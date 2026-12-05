# Our plans in the Wadi engine

[Wadi](https://github.com/bijoor/wadi) (MIT, forked at `keerthikds-wq/wadi`) turns one
house design into a 3D model, dimensioned floor plans, elevations and roof drawings.
`Utils/planToWadi.js` converts the plans our floor-plan tool draws into that design.

`tests/plan_to_wadi.test.js` pins the converter's properties and runs in our suite.
This folder is the stronger proof: the converted designs go through **Wadi's own
validator and renderer**, so we know the engine accepts them, not just our tests.

## Run it

```bash
# 1. a Wadi checkout with its editor deps (their CI uses --legacy-peer-deps)
git clone https://github.com/keerthikds-wq/wadi.git
cd wadi/editor && npm ci --legacy-peer-deps --ignore-scripts

# 2. convert our sample buildings (house, duplex, rental G+2, villa, flat)
node eval/wadi/convert.js <out-dir>

# 3. Wadi's checks (schema → wall/roof pipeline → structural conventions)
cd wadi/editor && npx tsx ../wadi-skill/architect/scripts/validate.mjs <out-dir>/<name>.json

# 4. Wadi's drawings (floor plans, elevations, roof) → SVG; look at them as PNG
npx tsx scripts/dump-svgs.mjs --in <out-dir>/<name>.json --out <out-dir>/svg_<name>
node eval/wadi/svgToPng.js <out-dir>/svg_<name>/2d/elevations/elevation_front.svg
```

## Results (2026-12-06)

All five: **valid** (schema + wall/roof pipeline) and **render** (7–18 drawings each).

The convention warnings that remain are understood and deliberate:

| Rule | Where | Why it stays |
|---|---|---|
| C19 | duplex, rental | Wadi reserves a landing at BOTH ends of the stair box, so an 11'-deep bay draws as 3–4 short flights. On site it's a 2-flight dog-leg stepped onto from the hall. The converter reports the model's flight count. |
| C24 | upper stairs | A stacked dog-leg's upper flight has no floor slab under it (it sits on its own waist slab). That's how it's built. |
| C14 | terrace, flat | A flat RCC terrace with a parapet is the roof. Wadi itself allows this. |
| C13 | flat | A flat sits on a building, not on a plinth of its own. |

## Wall quantities: ours against Wadi's estimator, and against hand counts

`Utils/wallQuantities.js` measures wall faces from the same design. It uses Wadi's
face rule (inside if a room is just beyond the face), on a 1.2" raster instead of
polygon unions. On the five samples (`editor/src/estimate/wallArea.ts` run through
`scripts/bricks_wadi_quantities.mts` in the Wadi checkout):

| | outside faces | inside faces |
|---|---|---|
| no stair well (house, flat, every storey's outside) | within **1%** of Wadi | within **1%** of Wadi |
| storeys with a stair well (railing walls) | within 1% | ours **5–7% lower** |
| terrace with a stair cabin | within ~4% | ours lower (317 vs 452 sq ft) |

Where we differ, hand counts say ours is right (`tests/wall_quantities.test.js`):

| case | hand | ours | Wadi |
|---|---|---|---|
| 10' × 10' room with a 3'6" railing side | 360.0 out / 299.2 in | 361 / 298 | 369 / 315 |
| the duplex's stair cabin, inside | 317 | 317 | 452 |

Wadi inflates every wall by 0.25 unit per face to work around its polygon library (its own
`plans/wall-composition-centreline-groups.md`), and its height grouping double-counts around
railings. The app hides the viewer's Quantities tab (Wadi's figure), so a plan shows one
number: ours, in the floor-plan tool's "Walls in this plan" card and its materials.

## What building it as 3D found and fixed

- **Our planner's common stair was 4' wide**: a 5' wish that the width fitter squeezed. No code
  staircase fits that (NBC 2016: riser ≤ 190 mm, tread ≥ 250 mm, common stair ≥ 0.9 m).
  The stair bay is now pinned at 7'6" (`Utils/planBuilding.js`, `STAIR_BAY_FT`).
- **Front elevation was the rear**: Wadi's front is its north face, so the road side goes at the top
  (our plan turned 180°).
- **Walls that nearly met crashed Wadi's wall union** (`@flatten-js`). All positions are now whole
  units (1.2"), so walls that meet on paper meet exactly.
- **Doors hugging a corner reached ~1" into the crossing wall**, because our drawing measures to
  centrelines. Openings are slid into the wall's clear span.
- **Openings on railing walls** (balcony, terrace) are skipped, and each skip is reported with its reason.
