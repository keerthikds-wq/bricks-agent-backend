/**
 * Model houses: complete designs a builder can walk through, show a customer, and make their
 * own. Each is a real plan from our own planner on an ordinary Indian plot (Utils/planBuilding,
 * Vastu and the building rules checked like any other), with a front (Utils/elevation) and an
 * inside (Utils/decor) chosen to go together.
 *
 * The plans are worked out once, by scripts/build_models.js, into data/model_houses.json, so
 * opening one is instant. A house that fails any rule never gets into that file.
 */
const fs = require("fs");
const path = require("path");
const FILE = path.join(__dirname, "../data/model_houses.json");

// [id, name, plot, facing, floors, type, brief, style, overrides, theme]
const LIST = [
    // ── small plots ──
    ["m01", "Compact 25 × 35", [25, 35], "East", 2, "duplex", "2BHK duplex", "contemporary", { palette: { wall: "#EFEBE3", accent: "#5A3B2A", trim: "#5A3B2A" } }, "white-oak"],
    ["m02", "Slim 20 × 40", [20, 40], "North", 2, "duplex", "3BHK duplex", "minimal", {}, "sage"],
    ["m03", "Narrow three-storey", [20, 50], "East", 3, "duplex", "3BHK duplex", "stone-wood", {}, "walnut"],
    ["m04", "Brick on a small plot", [20, 40], "West", 2, "duplex", "3BHK duplex", "brick", {}, "terracotta"],
    ["m05", "25 × 40 family home", [25, 40], "East", 2, "duplex", "3BHK duplex", "contemporary", { frontWall: "brick", rail: "ms", palette: { wall: "#F3EFE6", accent: "#3B3F44" } }, "monsoon"],
    ["m06", "25 × 50 with pooja", [25, 50], "North", 2, "duplex", "3BHK duplex with pooja", "tropical", {}, "kerala"],
    // ── one floor ──
    ["m07", "Single-floor 30 × 40", [30, 40], "East", 1, "house", "2BHK house", "simple", { palette: { wall: "#F1E3C6", trim: "#9C3D22", accent: "#9C3D22" } }, "terracotta"],
    ["m08", "Kerala single-floor", [40, 60], "East", 1, "house", "3BHK house with car parking and pooja", "kerala", {}, "kerala"],
    ["m09", "Mangalore-tiled cottage", [30, 50], "West", 1, "house", "2BHK house", "mangalorean", {}, "kerala"],
    ["m10", "Thinnai house", [30, 50], "North", 1, "house", "2BHK house with pooja", "thinnai", {}, "chettinad"],
    ["m11", "Single-floor modern", [40, 50], "North", 1, "house", "3BHK house with car parking", "contemporary", { frontWall: "concrete" }, "charcoal"],
    // ── 30 × 40 ──
    ["m12", "30 × 40 duplex", [30, 40], "East", 2, "duplex", "3BHK duplex villa with car parking", "contemporary", {}, "walnut"],
    ["m13", "30 × 40 white villa", [30, 40], "North", 2, "duplex", "3BHK duplex villa with car parking", "minimal", {}, "white-oak"],
    ["m14", "30 × 40 with louvers", [30, 40], "West", 2, "duplex", "3BHK duplex villa with car parking", "stone-wood", { palette: { wall: "#EDE8DD" } }, "sage"],
    ["m15", "30 × 40 jaali house", [30, 40], "South", 2, "duplex", "3BHK duplex villa with car parking", "jaali", {}, "terracotta"],
    ["m16", "30 × 40 three-storey", [30, 40], "East", 3, "duplex", "4BHK villa G+2 with car parking", "glass", {}, "charcoal"],
    ["m17", "1BHK rental floors", [30, 40], "East", 3, "rental", "G+2 rental 1BHK per floor", "simple", { palette: { wall: "#E9E4DA", trim: "#3E5568", accent: "#3E5568" }, rail: "ms" }, "white-oak"],
    // ── 30 × 50, 30 × 60 ──
    ["m18", "30 × 50 stone & wood", [30, 50], "East", 2, "duplex", "4BHK duplex villa with car parking", "stone-wood", {}, "walnut"],
    ["m19", "30 × 50 sandstone", [30, 50], "North", 2, "duplex", "3BHK duplex villa with car parking and pooja", "contemporary", { frontWall: "laterite", palette: { wall: "#EAD6B4", accent: "#7E4B2B", trim: "#7E4B2B" } }, "terracotta"],
    ["m20", "30 × 50 sloped roof", [30, 50], "West", 2, "duplex", "3BHK duplex villa with car parking", "kerala-contemporary", {}, "monsoon"],
    ["m21", "30 × 50 G+2 villa", [30, 50], "North", 3, "duplex", "4BHK luxury villa G+2 with car parking and pooja", "contemporary", { rail: "slats" }, "charcoal"],
    ["m22", "30 × 60 with study", [30, 60], "East", 2, "duplex", "4BHK duplex villa with car parking, pooja and study", "tropical", {}, "sage"],
    ["m23", "Rental floors 30 × 60", [30, 60], "North", 3, "rental", "G+2 rental 2BHK per floor", "contemporary", { frontWall: "brick" }, "white-oak"],
    // ── 40 × 50, 40 × 60 ──
    ["m24", "40 × 60 family villa", [40, 60], "North", 2, "duplex", "4BHK duplex villa with car parking and pooja", "contemporary", { palette: { wall: "#F4F0E8", accent: "#4A3428", trim: "#4A3428" } }, "walnut"],
    ["m25", "40 × 60 Kerala villa", [40, 60], "East", 2, "duplex", "4BHK duplex villa with car parking and pooja", "kerala", {}, "kerala"],
    ["m26", "40 × 60 white & glass", [40, 60], "West", 2, "duplex", "4BHK duplex villa with car parking", "minimal", { frontWall: "stone" }, "monsoon"],
    ["m27", "40 × 60 Chettinad house", [40, 60], "East", 2, "duplex", "4BHK duplex villa with pooja and car parking", "chettinad", {}, "chettinad"],
    ["m28", "40 × 60 G+2", [40, 60], "East", 3, "duplex", "5BHK villa G+2 with home theatre and car parking", "stone-wood", { palette: { wall: "#EFEAE0" } }, "charcoal"],
    ["m29", "40 × 50 tiled villa", [40, 50], "South", 2, "duplex", "4BHK duplex villa with car parking", "mediterranean", {}, "terracotta"],
    ["m30", "40 × 60 colonial", [40, 60], "North", 2, "duplex", "4BHK duplex villa with car parking and study", "colonial", {}, "sage"],
    ["m31", "40 × 60 haveli", [40, 60], "West", 2, "duplex", "4BHK duplex villa with car parking and pooja", "haveli", {}, "chettinad"],
    ["m32", "40 × 50 exposed brick", [40, 50], "East", 2, "duplex", "4BHK duplex villa with car parking", "brick", {}, "white-oak"],
    // ── 50 feet and wider ──
    ["m33", "50 × 60 villa", [50, 60], "East", 2, "duplex", "4BHK luxury villa with car parking, pooja and study", "tropical", {}, "walnut"],
    ["m34", "50 × 80 garden villa", [50, 80], "North", 2, "duplex", "5BHK luxury villa with car parking, pooja and study", "contemporary", { frontWall: "stone", palette: { wall: "#EDE9E1" } }, "charcoal"],
    ["m35", "60 × 80 bungalow", [60, 80], "West", 2, "duplex", "5BHK luxury villa with car parking, pooja and study", "kerala-contemporary", {}, "walnut"],
    ["m36", "60 × 80 glass villa", [60, 80], "East", 2, "duplex", "5BHK luxury villa with car parking, pooja and home theatre", "glass", {}, "monsoon"],
    ["m37", "50 × 60 single-floor", [50, 60], "North", 1, "house", "3BHK house with car parking, pooja and study", "tropical", {}, "sage"],
    ["m38", "60 × 60 tiled bungalow", [60, 60], "East", 1, "house", "4BHK house with car parking and pooja", "mangalorean", {}, "kerala"],
];
const defs = () => LIST.map(([id, name, plot, facing, floors, type, brief, style, overrides, theme]) => ({ id, name, plot: { width: plot[0], depth: plot[1] }, asked: yard(plot), facing, floors, type, brief, style, overrides, theme }));

/** A bigger plot keeps a proper front garden, as the bye-laws ask; small ones build to the usual line. */
function yard([w, d]) {
    if (d >= 80) return { front_setback: 15, rear_setback: 8, side_setback: 6 };
    if (w >= 50) return { front_setback: 10, rear_setback: 6, side_setback: 5 };
    if (w >= 40 && d >= 60) return { front_setback: 10, rear_setback: 5, side_setback: 4 };
    return {};
}
let cache = null;
/** Every model that passed: [{ …def, planned, geometry: [{label, geometry}], setbacks, facts }]. */
function all() {
    if (!cache) { try { cache = JSON.parse(fs.readFileSync(FILE, "utf8")); } catch (_) { cache = []; } }
    return cache;
}
const get = (id) => all().find((m) => m.id === id) || null;

/** The inside a model opens with: its theme, laid over the whole house. */
function decorOf(m) {
    const t = require("./decor").themeOf.get(m.theme);
    return t ? { theme: t.id, all: { ...t.look } } : undefined;
}

/** As the gallery shows it. */
const OLD = new Set(["kerala", "chettinad", "colonial", "mediterranean", "haveli", "mangalorean", "thinnai"]);
function brief(m) {
    const { STYLES } = require("./elevation");
    return {
        id: m.id, name: m.name, plot: m.plot, facing: m.facing, floors: m.floors, type: m.type, style: m.style,
        style_name: (STYLES.find((s) => s.id === m.style) || {}).name || "", ...m.facts,
        look: OLD.has(m.style) ? "traditional" : "modern",
        // the open space the design was drawn with, where it is not the usual
        front: m.asked.front_setback, side: m.asked.side_setback, rear: m.asked.rear_setback,
        image: `/viewer3d/models/${m.id}.jpg`, image_room: `/viewer3d/models/${m.id}r.jpg`,
    };
}

module.exports = { defs, all, get, brief, decorOf, FILE };
