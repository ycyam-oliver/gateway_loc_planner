# Multi-farm gateway placement planner

This repository is a self-contained static website for comparing gateway-placement plans across farms. It does not load the source floor-plan images or PDFs at runtime. Farm geometry, tagged rooms, main walls, gateway markers and signal heatmaps are redrawn in HTML, SVG and Canvas.

Live website: <https://ycyam-oliver.github.io/gateway_loc_planner/>

## Run locally

```bash
cd /Users/oliver/Desktop/D-Care/farm_gateways/html
python3 -m http.server 4173
```

Then open <http://127.0.0.1:4173>.

## Current budget recommendations

The planner compares 60 layouts with all gateways operating. Reception and room identification each carry half of the radio score, averaged over the nominal and shorter radio ranges. The budget rule values an additional gateway at 0.5 radio-score points. It chooses the count with the highest score after that deduction per installed gateway, among plans whose busiest gateway serves at most 100 modeled sows. Every larger count is checked, including upgrades that pay off only after several gateways have been added.

| Farm | Earlier budget count | Reviewed count | Reception | Room-type ID | Short-range reception | Busiest gateway |
|---|---:|---:|---:|---:|---:|---:|
| Laagveen | 19 | **19** | 98.99% | 98.48% | 93.05% | 100.0 sows |
| van Duinhoven Oss | 16 | **15** | 99.94% | 99.93% | 94.93% | 99.1 sows |
| Woensdrecht | 23 | **22** | 99.97% | 94.65% | 98.60% | 99.0 sows |

The 2 December Woensdrecht review kept H10 farther inside Farrowing B. On the 22-gateway plan, a neighboring room type dominates 32 of 3,008 tagged heatmap cells under the default wall-loss assumption.

Each candidate stays at least 0.6 m from walls and room boundaries and at least 4 m from other gateways in its room. The assumed mounting height is 2.25 m. Sows are distributed uniformly in the tagged area and assigned to their strongest same-room gateway. The equipment ceiling is 150 sows per gateway. Centered and staggered rows, arrangements adapted to each room’s occupied shape, and freely adjusted positions competed in the search.

Each of the 60 counts was challenged with two additional placement searches. Together they screened 3,408,515 possible single-gateway moves and tested coordinated alternatives. The full classifier checked the finalists. The displayed scores use the established six simulation sets. Layouts above the load target are available for comparison.

Expand **Compare performance by count** in the recommendation card to see the gain curve. The percentage cards show nominal modeled results. The wall-loss slider changes the heatmap.

## Laagveen geometry and capacity

The annotated counts add up to 1,054 tagged sows: 144 in Upper Gestation A, 72 in Upper Gestation B, 240 in Gestation C (Lower Gestation A), 60 in the separately enclosed Gestation C2 strip (Lower Gestation B), 60 in Insemination, 178 in Farrowing and 300 in Gilts. The count drawing therefore resolves the green strip below the 240-sow room, separated from it by a main wall, as a seventh physical tagged room (labelled Gestation C2 on the plan) rather than an untagged service area. Its west edge begins about 5.2 m to the right of the 240-sow room's west wall, leaving the reviewed lower-left exterior notch and an L-shaped combined footprint.

## van Duinhoven Oss geometry and optimization status

The redraw uses the underlying black construction lines as geometry. The translucent source colours are used only to assign a room type, and the revised red-wall PDF is used only to identify which black construction lines are main walls. Sow-occupied tagged areas are stored separately from circulation and service geometry. At the bottom of Gestation A, the long narrow gang rises around the top-left corner of Insemination and continues above that room as a stepped Z-shaped passage. Insemination begins at the same vertical level as the long gang. A separate narrow vertical passage—with main walls on both sides—continues downward immediately to the left of Insemination; the remaining white space below the long gang is not part of either passage. Beside Gestation B, the main wall continues vertically through the gap above its top-right corner and crosses the narrow passage at the adjoining stable's lower edge. That passage, the central gang—with its closed main-wall end on the right—and external/service strips remain visible for installation context but are excluded from tagged coverage. Farrowing B has an L-shaped sow-occupied polygon, followed by a separate narrow non-tagged hallway along its upper-right edge; the detached utility house and dimension line are not part of the room.

## Woensdrecht geometry and optimization

The Woensdrecht redraw treats the pink source lines as dimension rulers, not room boundaries or walls. It uses one physical drawing scale of 7.5 SVG units per metre: the lower envelope is 975 by 240 units for 130 m by 32 m, and the upper Gilts room is approximately 75 by 413 units for 10 m by 55 m. The source PDF is visually stretched by different amounts in its assembled plan sections, so its raster aspect ratios are not used as a metric scale. The upper Gilts room's top-left boundary follows the underlying construction line through the short stepped/T-shaped return instead of the approximate blue colour box. The left edges of the Gilts room, the office/technical block below it and Insemination B are all fixed at the same drawing coordinate (`x = 641`), forming the reviewed straight wall line. Untagged stable areas on both sides, the central cross-passage and the access/technical context below it remain visible for installation orientation but are excluded from tagged coverage.

The lower building envelope is drawn at the stated 130 m by 32 m proportions. From left to right, it contains Farrowing A (110 sows), Farrowing B (208), Gestation A (256), Insemination A (198), a narrow central service passage, Insemination B (168), Gestation B (448) and an untagged service area. The bottom-right corner of Insemination A follows the reviewed stepped/T-shaped recess. That recess continues across the narrow central passage and is outside the building footprint, rather than a service-filled rectangle; the adjacent main walls and construction outline are snapped to the same geometry. Together with the upper Gilts room (400), the seven tagged rooms contain 1,788 sows.

The top stepped/T-shaped Gilts corner is shared exactly by the tagged-room polygon, construction outline and main-wall overlay. The room and wall model therefore use the same snapped coordinates rather than the rough colour annotation or hand-drawn red stroke.

## Files

- `index.html` contains the accessible page structure.
- `styles.css` contains the responsive layout and visual design.
- `optimized_layouts.js` contains the generated Laagveen layouts.
- `van_duinhoven_oss_layouts.js` contains the generated van Duinhoven Oss layouts.
- `woensdrecht_layouts.js` contains the generated Woensdrecht layouts.
- `app.js` contains the farm switch, redrawn geometry, wall-aware heatmap, distance guides and decision logic.

The offline optimization scripts and private source drawings are intentionally not required by, or included in, this public website repository.

No external libraries, fonts, trackers or network requests are used.

## Model interpretation

- Signal strength uses distance, a nominal 2.25 m gateway height, a representative 0.70 m tag height, room clutter and an assumed loss for every reviewed main-wall crossing.
- Physical distance is scale-aware: exact block/room dimensions for Laagveen and van Duinhoven, and the verified 7.5 drawing-unit/m scale for Woensdrecht. Drawing coordinates are still used to count reviewed main-wall crossings.
- Room-type identification uses repeated eight-scan gateway detection and RSSI histories. The displayed overall score includes the difficult 10% of locations instead of hiding them behind easier areas.
- The heatmap shows the dominant room-type signal at each location. Hue identifies Gestation, Insemination, Farrowing or Gilts where present; saturation indicates strength and close contests are muted.
- The wall loss, gateway count and all display layers remain interactive for all three farms.
- Results are screening estimates. Real antenna patterns, tag sensitivity, mounting height, animals, equipment and wall materials still require an on-farm calibration survey.

## GitHub Pages deployment

The website is served directly from the repository root with GitHub Pages as plain static files.
