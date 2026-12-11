/**
 * How big a site is — one answer for every feature (the estimate, the builder
 * book's cost per sq ft, the site steps, the brief), so they can never disagree.
 *
 *   built_up_sqft   the size the builder declared: built-up area, all floors
 *                   ("a 4,500 sq ft house") — wins whenever it is set
 *   area_sqft       older sites: the area per floor, so the size is × floors
 *
 * A drawn floor plan never changes the site's size: it adds wall quantities to
 * an estimate only when it draws the same house (Utils/estimate).
 */
function siteSize(p) {
    const declared = Number(p && p.built_up_sqft) || 0;
    if (declared > 0) return { sqft: Math.round(declared), from: "declared" };
    const perFloor = Number(p && p.area_sqft) || 0;
    const floors = Math.max(1, Number(p && p.floors) || 1);
    return perFloor > 0 ? { sqft: Math.round(perFloor * floors), from: "per floor" } : { sqft: 0, from: "none" };
}

module.exports = { siteSize };
