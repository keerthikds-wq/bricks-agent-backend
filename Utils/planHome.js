/**
 * Where a drawing lives: on a site, or in the builder's saved plans (Model/SavedPlan).
 * One filter for both, used wherever a plan is read or kept — so a site never picks up a
 * saved plan's drawing, nor the other way round.
 */
const planHome = (p) => (p && p.is_saved_plan ? { saved_plan_id: p._id } : { project_id: p && p._id });

module.exports = { planHome };
