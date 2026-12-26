const mongoose = require("mongoose");
const Project        = require("../Model/Project");
const ProjectMember  = require("../Model/ProjectMember");
const Milestone      = require("../Model/Milestone");
const ProjectPayment = require("../Model/ProjectPayment");
const ProjectUpdate  = require("../Model/ProjectUpdate");
const Approval       = require("../Model/Approval");
const DailyLog       = require("../Model/DailyLog");
const User           = require("../Model/User");

const { visibleProjectFilter, callerId } = require("../Middleware/projectAccess");
const { notifyUsers, notifyProject }     = require("../Utils/projectNotify");
const invites   = require("../Utils/projectInvite");
const { emitToProject } = require("../Utils/realtime");

const ok   = (res, data, status = 200) => res.status(status).json({ success: true, data });
const fail = (res, status, message)    => res.status(status).json({ success: false, message });

/* ────────────────────────────── Projects ────────────────────────────── */

/** The owner's account, if their number has one, put on the site; they are told. */
async function linkClient(project, phone, builderId) {
    const existing = await User.findOne({ phone, is_delete: 0 });
    // An unverified number (beta password sign-up) proves nothing about
    // who holds it, so it does not earn a project. That client joins
    // through the invite link instead.
    if (!existing || existing.phone_verified === false || String(existing._id) === String(builderId)) return;
    project.client_id = existing._id;
    await Project.updateOne({ _id: project._id }, { $set: { client_id: existing._id } });
    await ProjectMember.updateOne(
        { project_id: project._id, user_id: existing._id, role: "client" },
        { $set: { ...ProjectMember.defaultCapabilities("client"), status: "active", invited_by: builderId, accepted_at: new Date() } },
        { upsert: true }
    );
    await notifyUsers([existing._id], {
        projectId: project._id,
        title: "You've been added to a project",
        body: `${project.name} — you can now follow progress live.`,
        kind: "invite",
        route: `/project/${project._id}`,
    });
}

const ten = (v) => String(v || "").replace(/\D/g, "").slice(-10);
/**
 * The owner's number was changed. Whoever was on the site by the old number is taken
 * off it (a wrong number must not keep seeing someone's house and its money); whoever
 * has the new one is put on. An owner who joined by an invite link stays.
 */
async function clientPhoneChanged(before, updated, builderId) {
    const was = ten(before.client_phone), now = ten(updated.client_phone);
    if (was === now) return;
    if (before.client_id) {
        const u = await User.findById(before.client_id).select("phone").lean();
        if (!u || (ten(u.phone) === was && was)) {
            await Project.updateOne({ _id: before._id }, { $set: { client_id: null } });
            await ProjectMember.updateMany({ project_id: before._id, user_id: before.client_id, role: "client" }, { $set: { status: "removed", removed_at: new Date() } });
        } else return;
    }
    if (now) await linkClient(updated, updated.client_phone, builderId);
}

// POST /api/projects   (builder only, plan-gated)
exports.createProject = async (req, res) => {
    try {
        const builderId = callerId(req);
        const {
            name, description, address, pincode, project_type, area_sqft, built_up_sqft, floors,
            budget, start_date, expected_end_date, cover_image,
            client_phone, client_name, longitude, latitude,
        } = req.body;

        if (!name) return fail(res, 400, "Project name is required");

        const project = await Project.create({
            builder_id: builderId,
            name,
            description,
            address,
            pincode,
            project_type,
            area_sqft,
            built_up_sqft: Number(built_up_sqft) > 0 ? Number(built_up_sqft) : 0,
            floors,
            budget,
            start_date,
            expected_end_date,
            cover_image,
            client_phone: client_phone || "",
            client_name:  client_name  || "",
            status: "planning",
            location: {
                type: "Point",
                coordinates: [Number(longitude) || 0, Number(latitude) || 0],
            },
        });

        // If the owner already has an account, link them immediately so the
        // project shows up on their home screen without an invite round-trip.
        if (client_phone) await linkClient(project, client_phone, builderId);

        // its stages, made from its floors and dates (Utils/stagePlan)
        const staged = await require("../Utils/stageStore").ensureStages(project).catch(() => null);
        return ok(res, staged ? { ...project.toObject(), phases: staged.phases, stages_v2: true } : project, 201);
    } catch (err) {
        console.error("createProject error:", err);
        return fail(res, 500, "Server error");
    }
};

/** Sites listed without their stage list yet get one (once each), so every screen reads the same stages. */
async function stagedAll(projects) {
    const todo = projects.filter((p) => !p.stages_v2).slice(0, 20);
    if (!todo.length) return projects;
    const { ensureStages } = require("../Utils/stageStore");
    const done = new Map();
    await Promise.all(todo.map(async (p) => { const s = await ensureStages(p).catch(() => null); if (s) done.set(String(p._id), s); }));
    return projects.map((p) => (done.has(String(p._id)) ? { ...p, phases: done.get(String(p._id)).phases, stages_v2: true, progress: done.get(String(p._id)).progress ?? p.progress } : p));
}

// GET /api/projects   — every project the caller can see, in any role
exports.listProjects = async (req, res) => {
    try {
        const userId = callerId(req);
        const filter = await visibleProjectFilter(userId, req.user);

        const projects = await stagedAll(await Project.find(filter)
            .sort({ createdAt: -1 })
            .limit(200)
            .lean());

        // Vendors have no business seeing budgets on projects they supply to.
        const isVendor = req.user?.role === "vendor";
        // The estimate a budget was locked against is the builder's own cost —
        // only the builder sees it (owners see the budget, never the cost).
        const me = String(req.user?._id || req.user?.id || "");
        const shaped = projects.map((p) => {
            const { budget_basis, ...rest } = p;
            const q = String(p.builder_id) === me ? p : rest;
            if (!isVendor) return q;
            const { budget, spent, ...safe } = q;
            return safe;
        });

        return ok(res, shaped);
    } catch (err) {
        console.error("listProjects error:", err);
        return fail(res, 500, "Server error");
    }
};

/**
 * A budget made from an estimate before the lock existed (adopt set only the
 * amount): carry it over as the approved budget — but only when that estimate
 * was made for this site's size. One made for another size (a 720 sq ft floor
 * plan on a 4,500 sq ft site) is not an approval of this house: it stays open,
 * and the estimate screen prices the site afresh. Looked at once per site.
 */
async function carryOldApproval(p) {
    if (p.budget_locked || p.budget_carried || !(p.budget > 0)) return null;
    const AiArtifact = require("../Model/AiArtifact");
    const base = await AiArtifact.findOne({ project_id: p._id, kind: "cost_estimate", is_delete: 0, "input.baseline": true }).sort({ createdAt: -1 }).lean();
    const set = { budget_carried: true };
    if (base) {
        const { siteSize } = require("../Utils/siteSize");
        const size = siteSize(p).sqft;
        const made = Number(base.result?.basis?.built_up_sqft) || 0;
        const tier = base.input?.baseline_tier || "standard";
        const total = Number(base.result?.tiers?.[tier]?.total_cost_inr) || 0;
        if (size > 0 && made > 0 && Math.abs(made - size) / size <= 0.15 && total > 0) {
            Object.assign(set, { budget_locked: true, budget_locked_at: base.updatedAt || base.createdAt || new Date(),
                budget_basis: { tier, estimate_total: total, estimate_id: base._id, sqft: Math.round(made) } });
        }
    }
    await Project.updateOne({ _id: p._id }, { $set: set });
    return set;
}

// GET /api/projects/:pid   (projectAccess("any"))
exports.getProject = async (req, res) => {
    try {
        const p = req.project.toObject();
        if (req.projectRole === "builder") {
            const carried = await carryOldApproval(p).catch(() => null);
            if (carried) Object.assign(p, carried);
        }
        // everyone reads the same stage list — made once, the first time anyone opens the site
        if (!p.stages_v2) {
            const staged = await require("../Utils/stageStore").ensureStages(p).catch(() => null);
            if (staged) Object.assign(p, { phases: staged.phases, stages_v2: true, progress: staged.progress ?? p.progress });
        }
        p.my_role       = req.projectRole;
        p.my_capabilities = req.membership
            ? {
                  can_log_progress: req.membership.can_log_progress,
                  can_view_finance: req.membership.can_view_finance,
                  can_approve:      req.membership.can_approve,
              }
            : { can_log_progress: true, can_view_finance: true, can_approve: true };

        if (req.projectRole === "vendor") {
            delete p.budget;
            delete p.spent;
        }
        if (req.projectRole !== "builder" && req.projectRole !== "admin") delete p.budget_basis;
        return ok(res, p);
    } catch (err) {
        console.error("getProject error:", err);
        return fail(res, 500, "Server error");
    }
};

// PATCH /api/projects/:pid   (builder only)
exports.updateProject = async (req, res) => {
    try {
        const allowed = [
            "name", "description", "address", "pincode", "project_type",
            "area_sqft", "built_up_sqft", "floors", "budget", "start_date", "expected_end_date",
            "cover_image", "status", "client_phone", "client_name",
        ];
        const updates = {};
        for (const k of allowed) if (req.body[k] !== undefined) updates[k] = req.body[k];
        // a locked approved budget changes only from the estimate (estimate/adopt), never a form
        if (req.project.budget_locked) delete updates.budget;

        if (req.body.longitude !== undefined || req.body.latitude !== undefined) {
            updates.location = {
                type: "Point",
                coordinates: [
                    Number(req.body.longitude) || req.project.location?.coordinates?.[0] || 0,
                    Number(req.body.latitude)  || req.project.location?.coordinates?.[1] || 0,
                ],
            };
        }

        let updated = await Project.findByIdAndUpdate(
            req.project._id,
            { $set: updates },
            { new: true, runValidators: true }
        );
        if (updates.client_phone !== undefined) {
            await clientPhoneChanged(req.project, updated, callerId(req)).catch((e) => console.error("owner link (non-fatal):", e.message));
            updated = await Project.findById(req.project._id);
        }

        // more or fewer floors, or another kind of build, before any stage has started:
        // the stage list is made again for the new building; dates moved: the plan follows
        const store = require("../Utils/stageStore");
        const reshaped = (updates.floors !== undefined && Number(updates.floors) !== Number(req.project.floors)) || (updates.project_type !== undefined && updates.project_type !== req.project.project_type);
        const redated = (updates.start_date !== undefined || updates.expected_end_date !== undefined);
        if (updated.stages_v2 && (reshaped || redated) && (updated.phases || []).every((s) => s.status === "pending" && !s.custom)) {
            await store.rebuildStages(updated).catch((e) => console.error("rebuild stages (non-fatal):", e.message));
            updated = await Project.findById(req.project._id);
        }

        emitToProject(req.project._id, "project:updated", { project: updated });
        return ok(res, updated);
    } catch (err) {
        console.error("updateProject error:", err);
        return fail(res, 500, "Server error");
    }
};

// POST /api/projects/:pid/reset   { stages?: true, journey?: true }   (builder only)
// Start the site's progress over: every stage unticked (progress worked out again)
// and the site journey's marks and skips cleared. Money is never touched — a
// payment already raised or paid stays exactly as it is.
exports.resetProject = async (req, res) => {
    try {
        const b = req.body || {};
        if (!b.stages && !b.journey) return fail(res, 400, "Say what to reset: stages, journey or both.");
        const out = {};
        if (b.stages) {
            await Milestone.updateMany({ project_id: req.project._id, is_delete: 0 }, { $set: { completed: false, completed_at: null, completed_by: null } });
            const phases = (req.project.phases || []).map((ph) => ({ ...(ph.toObject ? ph.toObject() : ph), status: "pending", completed_at: undefined, started_at: null, completed_by: null }));
            await Project.updateOne({ _id: req.project._id }, { $set: { phases, progress: 0 } });
            out.progress = 0;
            emitToProject(req.project._id, "project:reset", { stages: true, progress: out.progress });
        }
        if (b.journey) {
            await Project.updateOne({ _id: req.project._id }, { $set: { "workflow.skipped": [], "workflow.marked": [] } });
            out.journey = true;
        }
        return ok(res, out);
    } catch (err) {
        console.error("resetProject error:", err);
        return fail(res, 500, "Server error");
    }
};

// PUT /api/projects/:pid/phase/:index   (builder or staff who can log)
exports.updatePhase = async (req, res) => {
    try {
        const idx = parseInt(req.params.index, 10);
        if (isNaN(idx) || idx < 0 || idx >= req.project.phases.length) {
            return fail(res, 400, "Invalid phase index");
        }
        const { status, notes } = req.body;
        const set = {};
        if (status !== undefined) {
            set[`phases.${idx}.status`] = status;
            if (status === "completed") set[`phases.${idx}.completed_at`] = new Date();
        }
        if (notes !== undefined) set[`phases.${idx}.notes`] = notes;

        if (status === "in_progress" && !req.project.phases[idx].started_at) set[`phases.${idx}.started_at`] = new Date();
        const updated = await Project.findByIdAndUpdate(req.project._id, { $set: set }, { new: true });
        // older apps still move stages one by one through here: progress follows the stages
        if (updated.stages_v2) updated.progress = await require("../Utils/stageStore").refreshProgress(updated._id, updated.phases);

        emitToProject(req.project._id, "project:phase", { index: idx, phase: updated.phases[idx] });
        if (status === "completed") {
            await notifyProject(req.project._id, {
                title: "Phase completed",
                body: `${updated.phases[idx].name} — ${updated.name}`,
                kind: "milestone",
                route: `/project/${req.project._id}`,
                excludeUserId: callerId(req),
            });
            // that stage's payment is now owed (Controller/billing.js)
            const raised = await require("./billing").onPhaseCompleted(updated, idx, callerId(req));
            if (raised.length) return ok(res, { ...updated.toObject(), payments_raised: raised.map((p) => p._id) });
        }
        return ok(res, updated);
    } catch (err) {
        console.error("updatePhase error:", err);
        return fail(res, 500, "Server error");
    }
};

/* ────────────────────────────── Members ─────────────────────────────── */

// GET /api/projects/:pid/members
exports.listMembers = async (req, res) => {
    try {
        const members = await ProjectMember.find({
            project_id: req.project._id,
            status: { $ne: "removed" },
        })
            .populate("user_id", "name phone profile role staff_type trade")
            .lean();

        const builder = await User.findById(req.project.builder_id).select("name phone profile").lean();

        return ok(res, {
            builder: builder ? { ...builder, role: "builder" } : null,
            members,
        });
    } catch (err) {
        console.error("listMembers error:", err);
        return fail(res, 500, "Server error");
    }
};

// DELETE /api/projects/:pid/members/:memberId   (builder only)
exports.removeMember = async (req, res) => {
    try {
        const m = await ProjectMember.findOne({ _id: req.params.memberId, project_id: req.project._id });
        if (!m) return fail(res, 404, "Member not found");

        m.status = "removed";
        m.removed_at = new Date();
        await m.save();

        if (m.role === "client") {
            await Project.updateOne({ _id: req.project._id }, { $set: { client_id: null } });
        }
        return ok(res, { removed: true });
    } catch (err) {
        console.error("removeMember error:", err);
        return fail(res, 500, "Server error");
    }
};

// PATCH /api/projects/:pid/members/:memberId   (builder only) — tune capabilities
exports.updateMember = async (req, res) => {
    try {
        const allowed = ["can_log_progress", "can_view_finance", "can_approve", "staff_type", "trade"];
        const updates = {};
        // another role brings what that role can usually do; anything said outright wins
        if (["site_engineer", "supervisor", "mason", "contractor"].includes(req.body.staff_type)) Object.assign(updates, ProjectMember.defaultCapabilities("field_staff", req.body.staff_type));
        for (const k of allowed) if (req.body[k] !== undefined) updates[k] = req.body[k];

        const m = await ProjectMember.findOneAndUpdate(
            { _id: req.params.memberId, project_id: req.project._id },
            { $set: updates },
            { new: true, runValidators: true }
        );
        if (!m) return fail(res, 404, "Member not found");
        return ok(res, m);
    } catch (err) {
        console.error("updateMember error:", err);
        return fail(res, 500, "Server error");
    }
};

// POST /api/projects/:pid/members/:memberId/restore   (builder only) — Undo
exports.restoreMember = async (req, res) => {
    try {
        const m = mongoose.isValidObjectId(req.params.memberId) && await ProjectMember.findOne({ _id: req.params.memberId, project_id: req.project._id, status: "removed" });
        if (!m) return fail(res, 404, "Nothing to bring back");
        m.status = m.accepted_at ? "active" : "invited";
        m.removed_at = undefined;
        await m.save();
        if (m.role === "client" && !req.project.client_id) await Project.updateOne({ _id: req.project._id }, { $set: { client_id: m.user_id } });
        return ok(res, m);
    } catch (err) {
        console.error("restoreMember error:", err);
        return fail(res, 500, "Server error");
    }
};

/* ────────────────────────────── Invites ─────────────────────────────── */

// POST /api/projects/:pid/invite   (builder only)
exports.createInvite = async (req, res) => {
    try {
        const { role, staff_type = null, trade = "", phone = "" } = req.body;
        if (!["client", "field_staff"].includes(role)) {
            return fail(res, 400, "role must be 'client' or 'field_staff' (vendors are invited from the vendor roster)");
        }
        if (role === "field_staff" && !["site_engineer", "supervisor", "mason", "contractor"].includes(staff_type)) {
            return fail(res, 400, "staff_type is required for field staff");
        }

        const builder = await User.findById(callerId(req)).select("name").lean();

        const token = invites.createProjectInvite({
            projectId: req.project._id,
            role,
            staffType: staff_type,
            trade,
            invitedBy: callerId(req),
            phone,
        });

        const msg = invites.buildInviteMessage({
            token,
            inviterName: builder?.name || "Your builder",
            projectName: req.project.name,
            role,
            staffType: staff_type,
        });

        return ok(res, { token, role, staff_type, ...msg });
    } catch (err) {
        console.error("createInvite error:", err);
        return fail(res, 500, "Server error");
    }
};

// GET /api/projects/invite/:token   — public preview shown before login
exports.inviteInfo = async (req, res) => {
    try {
        const payload = invites.decodeInvite(req.params.token, "project_invite");
        const project = await Project.findOne({ _id: payload.project_id, is_delete: 0 })
            .select("name address cover_image builder_id")
            .lean();
        if (!project) return fail(res, 404, "That project no longer exists");

        const builder = await User.findById(project.builder_id).select("name profile").lean();

        return ok(res, {
            project_name: project.name,
            address:      project.address,
            cover_image:  project.cover_image,
            builder_name: builder?.name || "",
            role:         payload.role,
            staff_type:   payload.staff_type,
            role_label:   invites.roleLabel(payload.role, payload.staff_type),
        });
    } catch (err) {
        return fail(res, err.status || 500, err.message || "Server error");
    }
};

// POST /api/projects/invite/:token/accept   (any authenticated user)
exports.acceptInvite = async (req, res) => {
    try {
        const userId  = callerId(req);
        const payload = invites.decodeInvite(req.params.token, "project_invite");

        const project = await Project.findOne({ _id: payload.project_id, is_delete: 0 });
        if (!project) return fail(res, 404, "That project no longer exists");

        if (project.builder_id.toString() === userId.toString()) {
            return fail(res, 400, "You are the builder on this project.");
        }

        const caps = ProjectMember.defaultCapabilities(payload.role, payload.staff_type);

        const member = await ProjectMember.findOneAndUpdate(
            { project_id: project._id, user_id: userId, role: payload.role },
            {
                $set: {
                    staff_type:  payload.staff_type || null,
                    trade:       payload.trade || "",
                    ...caps,
                    status:      "active",
                    invited_by:  payload.invited_by,
                    accepted_at: new Date(),
                },
            },
            { upsert: true, new: true, setDefaultsOnInsert: true }
        );

        // A project has exactly one client — record it on the project too.
        if (payload.role === "client") {
            await Project.updateOne({ _id: project._id }, { $set: { client_id: userId } });
        }

        // Align the user's global role if they were still on the default.
        const user = await User.findById(userId);
        if (user && payload.role === "field_staff" && user.role === "client") {
            user.role = "field_staff";
            user.staff_type = payload.staff_type || user.staff_type;
            if (payload.trade) user.trade = payload.trade;
            await user.save();
        }

        await notifyUsers([project.builder_id], {
            projectId: project._id,
            title: "Invite accepted",
            body: `${user?.name || "Someone"} joined ${project.name}`,
            kind: "success",
            route: `/project/${project._id}`,
        });

        return ok(res, { joined: true, project_id: project._id, role: member.role, member });
    } catch (err) {
        console.error("acceptInvite error:", err);
        return fail(res, err.status || 500, err.message || "Server error");
    }
};

/* ───────────────────────────── Dashboard ────────────────────────────── */

const ORDER = ["active", "on_hold", "planning", "completed", "archived"];

// GET /api/projects/dashboard   — role-aware home screen payload
exports.dashboard = async (req, res) => {
    try {
        const userId = callerId(req);
        const role   = req.user?.role || "client";
        const filter = await visibleProjectFilter(userId, req.user);

        const projects = await stagedAll(await Project.find(filter).sort({ createdAt: -1 }).limit(100).lean());
        const ids = projects.map((p) => p._id);

        const [recentUpdates, upcomingMilestones, pendingPayments, pendingApprovals] = await Promise.all([
            ProjectUpdate.find({ project_id: { $in: ids }, is_delete: 0 })
                .sort({ createdAt: -1 }).limit(10).lean(),
            Milestone.find({ project_id: { $in: ids }, completed: false, is_delete: 0 })
                .sort({ due_date: 1 }).limit(10).lean(),
            ProjectPayment.countDocuments({ project_id: { $in: ids }, status: "pending", is_delete: 0 }),
            Approval.countDocuments({ project_id: { $in: ids }, status: "pending", is_delete: 0 }),
        ]);

        // Per-project headcount and next milestone.
        //
        // A project card that shows only progress and budget is a progress bar
        // with a name on it. What makes it worth looking at is whether anyone
        // is on that site today and what is due next — and neither lives on the
        // Project document, so the card could not show them however it was
        // designed.
        //
        // Two grouped aggregations for the whole set rather than a query per
        // card: at 50 projects the naive version is 100 round trips to render
        // one screen.
        const startOfToday = new Date();
        startOfToday.setHours(0, 0, 0, 0);

        const [todayLogs, nextMilestones] = await Promise.all([
            ids.length
                ? DailyLog.aggregate([
                      { $match: { project_id: { $in: ids }, is_delete: 0, log_date: { $gte: startOfToday } } },
                      { $group: { _id: "$project_id", workers: { $sum: "$total_workers" } } },
                  ])
                : [],
            ids.length
                ? Milestone.find({
                      project_id: { $in: ids }, completed: false, is_delete: 0,
                      due_date: { $ne: null },
                  }).sort({ due_date: 1 }).select("project_id title due_date").lean()
                : [],
        ]);

        const workersBy = new Map(todayLogs.map((r) => [String(r._id), r.workers || 0]));
        const nextBy = new Map();
        for (const m of nextMilestones) {
            // Sorted by due date, so the first one seen per project is the next
            // one due.
            const k = String(m.project_id);
            if (!nextBy.has(k)) nextBy.set(k, { title: m.title, due_date: m.due_date });
        }

        const decorate = (p) => ({
            ...p,
            // Absent rather than 0 when nobody logged: "no report yet" and
            // "nobody turned up" are different facts, and the card says so.
            workers_today: workersBy.has(String(p._id)) ? workersBy.get(String(p._id)) : null,
            next_milestone: nextBy.get(String(p._id)) || null,
            // The phase actually underway, so the card can name the stage
            // without the app re-deriving it from the phases array.
            current_stage: (p.phases || []).find((ph) => ph.status === "in_progress")?.name || null,
        });

        const payload = {
            role,
            projects_count:  projects.length,
            active_projects: projects.filter((p) => p.status === "active").length,
            recent_updates:  recentUpdates,
            upcoming_milestones: upcomingMilestones,
            pending_approvals:   pendingApprovals,
            // every site, the running ones first and the archived last (this was cut to five, so a
            // builder with six sites never saw the sixth on the Projects tab)
            projects: [...projects].sort((a, b) => ORDER.indexOf(a.status) - ORDER.indexOf(b.status)).map(decorate),
        };

        // Money is builder + client only.
        if (role === "builder" || role === "client") {
            payload.total_budget    = projects.reduce((s, p) => s + (p.budget || 0), 0);
            payload.total_spent     = projects.reduce((s, p) => s + (p.spent  || 0), 0);
            payload.pending_payments = pendingPayments;

            // The business position, across every project the caller can see.
            //
            // `total_budget` and `total_spent` alone cannot answer the questions
            // a builder actually has — what am I owed, what do I owe, are wages
            // outstanding, am I heading over budget on committed cost rather
            // than on cash already gone. All of it comes from one aggregation
            // over the ledger so the figures cannot disagree with each other.
            const { positionFor, forClient } = require("./ledger");
            const position = await positionFor(ids);

            if (role === "client") {
                // The owner gets the shared ledger, not the builder's purchase
                // book. See ledger.forClient for why this is not a flag on the
                // same object: `spent` and the cost categories would let an
                // owner read the builder's margin straight off the screen.
                payload.finance = {
                    ...forClient(position),
                    contract_value: payload.total_budget,
                    balance: payload.total_budget - position.received,
                    balance_paise:
                        payload.total_budget * 100 - position.received_paise,
                };
                delete payload.total_spent;

                payload.total_received   = position.received;
                payload.total_receivable = position.receivable;
                payload.outstanding      = position.receivable;
            } else {
                payload.finance = {
                    ...position,
                    // Cost committed whether or not it has been paid. This is the
                    // number that warns of an overrun; `spent` reports it too late.
                    committed: position.paid + position.payable,
                    budget_remaining: payload.total_budget - (position.paid + position.payable),
                };

                // Flat aliases so a screen can read a single figure without
                // destructuring, and so the names match what the app asks for.
                payload.total_received   = position.received;
                payload.total_receivable = position.receivable;
                payload.total_paid       = position.paid;
                payload.total_payable    = position.payable;
                payload.outstanding      = position.receivable;
                payload.wages_due        = position.wages_due;
                payload.net_position     = position.net_position;
            }
        }

        if (role === "builder") {
            const { getStatus } = require("../Utils/subscription");
            const user = await User.findById(userId);
            payload.subscription = await getStatus(user);
        }

        return ok(res, payload);
    } catch (err) {
        console.error("dashboard error:", err);
        return fail(res, 500, "Server error");
    }
};
