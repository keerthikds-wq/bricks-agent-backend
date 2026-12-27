/**
 * The sample house of the brief: 30' × 55', road on the east, ground + 2 floors, a lift, two
 * cars, one bedroom at the rear of the ground floor and two on each floor above.
 * Written in inches from the building's south-east corner (x to the north, y to the west),
 * which is this engine's own frame: the road at the bottom, x from the left.
 * Made-up client. Used by the tests and the command line.
 */
const { inch, feet } = require("./units");
const { box } = require("./geom");
const R = (a) => box(inch(a[0]), inch(a[1]), inch(a[2]), inch(a[3]));
const kindOf = ([x0, y0, x1, y1]) => (Math.min(x1 - x0, y1 - y0) > 5 ? (x0 === 0 || y0 === 0 || x1 === 280 || y1 === 560 ? "ext" : "stair") : "int");

const CORE = [[9, 186, 140, 195], [50, 195, 59, 255], [119, 195, 128, 255], [9, 255, 128, 264], [9, 342, 140, 351]];
const UP = {
    walls: [[0, 0, 9, 560], [271, 42, 280, 560], [0, 0, 140, 9], [0, 551, 280, 560], [140, 42, 280, 51], [135.5, 9, 140, 186], [9, 123, 135.5, 127.5], [140, 186, 176.5, 195], [172, 195, 176.5, 342], [140, 342, 176.5, 351], [135.5, 351, 140, 551], [94, 351, 98.5, 399], [9, 399, 98.5, 403.5], [214, 342, 271, 351], [214, 351, 218.5, 427.5], [140, 399, 218.5, 403.5], [218.5, 423, 271, 427.5], ...CORE],
    rails: [[140, 0, 280, 4.5], [275.5, 4.5, 280, 42]],
    doors: [["MD", 172, 205, 176.5, 247, 1, "+x"], ["D1", 135.5, 360, 140, 396, 1, "-x"], ["D1", 150, 399, 186, 403.5, 0, "+y"], ["D2", 94, 360, 98.5, 390, 1, "-x"], ["D2", 214, 360, 218.5, 390, 1, "+x"], ["D2", 96, 123, 126, 127.5, 1, "+y"], ["D3", 20, 186, 44, 195, 0, "-y"], ["SD", 165, 42, 237, 51, 0, "s"], ["O1", 135.5, 75, 140, 117, 0, "o"], ["LD", 119, 205, 128, 241, 0, "l"]],
    wins: [["W2", 45, 0, 93, 9], ["V1", 0, 144, 9, 168], ["V1", 0, 213, 9, 237], ["W3", 0, 279, 9, 327], ["V1", 0, 363, 9, 387], ["W1", 42, 551, 102, 560], ["W2", 0, 455, 9, 503], ["W1", 176, 551, 236, 560], ["W2", 271, 465, 280, 513], ["V1", 271, 375, 280, 399], ["W1", 271, 235, 280, 295], ["W1", 271, 95, 280, 155]],
    rooms: [["Kitchen", "kitchen", 9, 9, 135.5, 123], ["Utility", "utility", 9, 127.5, 135.5, 186], ["Living", "living", 140, 51, 271, 186], ["Balcony", "balcony", 140, 0, 280, 42], ["Dining", "dining", 176.5, 186, 271, 351], ["Master bath", "bathroom", 9, 351, 94, 399], ["Master bedroom", "master_bedroom", 9, 403.5, 135.5, 551], ["Common bath", "bathroom", 218.5, 351, 271, 423], ["Bedroom 2", "bedroom", 140, 427.5, 271, 551], ["Passage", "passage", 140, 351, 214, 399], ["Lobby", "passage", 128, 195, 172, 342], ["Duct", "duct", 9, 195, 50, 255]],
};
const GF = {
    walls: [[0, 186, 9, 560], [271, 186, 280, 560], [0, 551, 280, 560], [203, 186, 271, 195], [203, 195, 207.5, 342], [140, 342, 271, 351], [135.5, 351, 140, 551], [94, 351, 98.5, 399], [9, 399, 135.5, 403.5], ...CORE],
    rails: [],
    doors: [["MD", 152, 342, 194, 351, 0, "+y"], ["O1", 214, 342, 256, 351, 0, "o"], ["O1", 135.5, 357, 140, 399, 0, "o"], ["D2", 102, 399, 132, 403.5, 0, "+y"], ["D2", 94, 360, 98.5, 390, 1, "-x"], ["D3", 20, 186, 44, 195, 0, "-y"], ["LD", 119, 205, 128, 241, 0, "l"]],
    wins: [["V1", 0, 213, 9, 237], ["W3", 0, 279, 9, 327], ["V1", 0, 363, 9, 387], ["W1", 42, 551, 102, 560], ["W2", 0, 455, 9, 503], ["W1", 176, 551, 236, 560], ["W1", 271, 430, 280, 490], ["W2", 271, 240, 280, 288]],
    rooms: [["Car parking", "parking", 0, 0, 280, 186], ["Kitchen", "kitchen", 207.5, 195, 271, 342], ["Living / dining", "living", 140, 351, 271, 551], ["Bedroom", "bedroom", 9, 403.5, 135.5, 551], ["Bath", "bathroom", 9, 351, 94, 399], ["Lobby", "passage", 128, 195, 203, 342], ["Electrical", "duct", 9, 195, 50, 255]],
};
const floor = (label, F) => ({
    label,
    rooms: F.rooms.map(([name, type, ...r]) => ({ name, type, ...R(r) })),
    walls: [...F.walls.map((w) => ({ ...R(w), kind: kindOf(w) })), ...F.rails.map((w) => ({ ...R(w), kind: "rail" }))],
    doors: F.doors.map(([mark, x0, y0, x1, y1, hinge, dir]) => ({ mark, ...R([x0, y0, x1, y1]), along: x1 - x0 > y1 - y0 ? "x" : "y", hinge, swing: { s: "slide", o: "open", l: "lift" }[dir] || dir[0] })),
    windows: F.wins.map(([mark, x0, y0, x1, y1]) => ({ mark, ...R([x0, y0, x1, y1]), along: x1 - x0 > y1 - y0 ? "x" : "y" })),
});
const op = (name, w, h, sill = 0) => ({ name, w: inch(w), h: inch(h), sill: inch(sill) });

module.exports = () => ({
    schema: 1,
    project: { siteId: "", name: "Residence, 30' x 55' plot", client: "Sample client", address: "(site address)", drawingNo: "BA-SAMPLE-001", date: "2026-12-27", revisions: [{ rev: "R0", date: "2026-12-27", note: "First issue for review" }] },
    plot: { width: feet(30), depth: feet(55), facing: "East", roadWidth: null, setbacks: { front: feet(5), rear: inch(40), left: inch(40), right: inch(40) } },
    building: { width: inch(280), depth: inch(560) },
    levels: { plinth: inch(18), storey: feet(10), headroom: feet(8), parapet: feet(3), slab: 0 },
    grid: { x: [["A", 6], ["B", 140], ["C", 274]].map(([id, v]) => ({ id, at: inch(v) })), y: [["1", 9], ["2", 190.5], ["3", 346.5], ["4", 551]].map(([id, v]) => ({ id, at: inch(v) })), omit: [] },
    columns: { b: inch(12), d: inch(18), byLine: { B: { b: inch(15), d: inch(18) } } },
    openings: {
        MD: op("Main door, teak frame and shutter", 42, 84), D1: op("Bedroom door, flush shutter", 36, 84), D2: op("Bath and utility door, water-resistant", 30, 84), D3: op("Duct / electrical door, steel", 24, 84),
        SD: op("Balcony sliding door, glazed", 72, 84), O1: op("Cased opening, no shutter", 42, 84), LD: op("Lift landing door (confirm with lift maker)", 36, 84),
        W1: op("Window, 3-track sliding with mesh", 60, 48, 36), W2: op("Window, 2-track sliding with mesh", 48, 48, 36), W3: op("Stair window, fixed + louvre", 48, 48, 36), V1: op("Ventilator, louvred", 24, 24, 60),
    },
    floors: [floor("Ground floor", GF), floor("First floor", UP), floor("Second floor", UP)],
    stair: { ...R([9, 264, 135, 342]), bay: R([0, 255, 140, 351]), along: "x", flipU: false, flipV: true, flight: inch(39), well: 0, tread: inch(10), risers: [9, 9], landing: inch(39), toTerrace: true },
    lift: R([59, 195, 119, 255]),
    tanks: null,
    basis: { fck: 25, fy: 500, sbc: 150, soil: "assumed", founding: feet(7), exposure: "moderate", zone: "III", wind: 47, floorsDesigned: 3, tankLitres: 2000, openGround: true, people: 10 },
    firm: { name: "Sample Constructions", address: "", phone: "" },
    units: "imperial",
    notes: [],
});
