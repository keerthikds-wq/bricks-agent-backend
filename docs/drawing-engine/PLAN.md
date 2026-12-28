# Working drawings from a house plan

Written for Bricks Agent, 27 December 2026. Branch: `drawing-engine`.

## What it does

A builder draws a floor plan in the app, answers a short form, and gets a set of A3 working drawings: 21 sheets for a normal house, as a PDF and a DXF, with checks, quantities and calculations. The drawings belong to the site they are for.

    house plan + short form  →  building model (JSON)  →  design  →  sheets + checks  →  PDF, DXF, quantities

The building model is the only source. The same model and the same engine version give the same files to the last byte. AI writes no line and no number here: it can only help draw the house plan that goes in, which the builder sees and confirms.

## Where the code is

| Part | Place | Knows about |
|---|---|---|
| Engine | `drawings/` | only the model. No web, database or users |
| Records | `Model/DrawingSet.js`, `DrawingFile.js`, `MaterialNeed.js` | sites |
| Background work | `Utils/drawingWorker.js` | the engine and plain data |
| Routes and roles | `Controller/drawings.js`, `Routes/project.js` | sites and users |
| Screens | app: `lib/view/Projects/drawings/` | the routes |

Inside `drawings/`: `model/` (exact units, from plan to model, checks on input), `codes/` (every code value), `analysis/` (3D frame), `design/`, `sheets/`, `drawing/` (PDF, DXF, SVG writers), `quantities/`, `checks/`. `drawings/index.js` is the only way in: `fit(plan)` and `generate(model)`.

In `sheets/`: `plan.js` (floor plans), `house.js` (cover, site, terrace, section, elevations, schedule), `structure.js` (steel sheets), `papers.js` (tables). They share `fittings.js` (furniture and cars, flat and solid), `axo.js` (3D pictures), `faces.js` (the outside walls), `details.js` (enlarged corners) and `patterns.js` (brick, concrete, sand, earth).

The house sheets are open to everyone on the site, so no bar is ever drawn on them. `tests/drawing_sets.test.js` checks this.

## Why JavaScript and not Python

The kit's reference engine is Python. The choices were:

1. **Python beside the server.** Render's free Node service has no Python; it needs a second service, which costs more and sleeps separately.
2. **JavaScript in the same server (chosen).** The house planner is JavaScript already, so the model is made without a second copy of the rules, and there is one thing to deploy.
3. **On the phone.** Two engines to keep equal, and old phones are slow.

The new engine was compared with the kit's own results for its sample house: dead load 5,617 against 5,626 kN, earthquake push 193 against 199 kN, sway 0.0019 for both.

## Decisions

- **Lengths** are whole sixteenths of an inch, so dimensions add up exactly.
- **PDF** by pdfkit with the Figtree font inside; **DXF** by our own writer with named layers and real dimension objects.
- **Files** are kept gzipped in the database, about 0.3 MB a set, and leave only through the site's own routes. Nothing goes to a public file host.
- **Revisions** (R0, R1, …) are never changed. Each keeps its model, the engine version, who made it and when, and what changed since the one before.
- **Structural sheets** are closed until the server says otherwise: `DRAWINGS_STRUCTURE` = `off` (default), `on`, or a list of phone numbers. The owner of a site never sees them.
- **Approved** is a button the builder presses after the engineer has checked and signed on paper. It records who, when and the engineer's name. It does not change the drawings: "FOR ENGINEER'S REVIEW. NOT FOR CONSTRUCTION UNTIL SIGNED." is printed on every structural sheet and can't be switched off.
- **Quantities** go to the site's materials only on a clear yes, as "needed" beside what came. They never change stock or bills.

## What it will not design

More than ground + 3, basements, sloping sites, spans over 6 m, floating columns, grids that are not square, soil under 80 kN/m², and houses whose columns stand so close to the plot line that they need a raft. It says so plainly and stops.

## Phases

- [x] 1 Units, model, column grid from a house plan
- [x] 2 House sheets 1 to 8
- [x] 3 Loads, 3D frame, beams, columns, slabs, footings, stair, tanks
- [x] 4 Structural sheets 9 to 18, quantities, calculations, check report
- [x] 5 Checks, with a test for each of the twelve known mistakes
- [x] 6 Records, background work, routes, roles
- [x] 7 AI brief: covered by the floor-plan tool, which turns words into a plan the builder confirms
- [x] 8 Room layout: the app's own planner
- [ ] App screens: see the app's repository
- [ ] A licensed engineer compares a set with a design of their own
- [ ] Every value in `drawings/codes/index.js` ticked by that engineer (`verifiedBy`)

## Risks

| Risk | What is done about it |
|---|---|
| Code values were taken from general practice, not read from the printed code | Each has its clause and `verifiedBy: null`, and is printed on the last sheet for the engineer |
| IS 1893 has a 2025 edition whose standing is unclear | The 2016 edition is used, and the engineer is asked |
| Someone builds from an unsigned set | The printed line, the closed structural sheets, the soil warning on three sheets |
| A small server is slow | One set at a time, off the main thread, four minutes at most |
| Soil value assumed | Printed in red on the cover, footing and review sheets |

## Tests

    node tests/drawings.test.js        # the engine: known answers, checks, all 38 model houses
    node tests/drawing_sets.test.js    # routes: roles, other firms, revisions, quantities
