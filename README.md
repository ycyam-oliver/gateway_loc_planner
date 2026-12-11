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

The planner compares 100 layouts with all gateways operating. Reception and room identification each carry half of the radio score, averaged over the nominal and shorter radio ranges, except at Vossen where only one tagged room type exists and room identification is N/A. The budget rule chooses the first count meeting the 100-sow target after which no later plan gains more than 0.5 modeled performance points per added gateway on average.

| Farm | Earlier budget count | Reviewed count | Reception | Room-type ID | Short-range reception | Busiest gateway |
|---|---:|---:|---:|---:|---:|---:|
| Laagveen | 19 | **19** | 98.99% | 98.48% | 93.05% | 100.0 sows |
| van Duinhoven Oss | 16 | **16** | 99.97% | 99.96% | 96.27% | 99.1 sows |
| Woensdrecht | 23 | **22** | 99.97% | 94.48% | 98.58% | 99.0 sows |
| Willemsen | — | **32** | 100.00% | 91.73% | 99.89% | 100.0 sows |
| Vossen | — | **24** | 100.00% | N/A | 100.00% | 98.6 sows |
| Koen van Limpt | 18 | **19** | 99.83% | 95.74% | 98.26% | 99.0 sows |

The 2 December Woensdrecht review kept H10 farther inside Farrowing B. In that review's 22-gateway plan, a neighboring room type dominates 32 of 3,008 tagged heatmap cells under the default wall-loss assumption.

On 3 December, all 60 count-specific layouts were audited for placements within 1.0 m of a wall or room boundary and for large rearrangements between adjacent counts. Display IDs were ignored and physical positions were matched within each room. Two counterfactual optimization passes changed 27 layouts while preserving the established reception, difficult-corner, sow-capacity and room-distance safeguards. Near-wall review flags fell from 14 to 3 and large adjacent-count matches from 19 to 6. The recommended counts remained 19, 15 and 22. The three retained near-wall flags occur only in the lower-count van Duinhoven layouts; every recommended layout is free of the 1.0 m review flag.

A subsequent comprehensive refinement challenged every count—not only layouts crossing a warning threshold—with regular room patterns, coherent group moves, adjacent-count seeds and 16 stochastic multi-room restarts. It generated 10,764 alternatives and fully scored 690 finalists. Layouts changed at 6 Laagveen counts, 11 van Duinhoven counts and all 22 Woensdrecht counts. A continuous 2.0 m soft-clearance preference and nearest-neighbour spacing balance were used only inside the established performance tie; the legal minimum remains 0.6 m. Woensdrecht's 20-gateway H20 moved from 1.25 m to 2.75 m clearance. All 16 Woensdrecht layouts that previously contained a gateway below 1.5 m were cleared. Van Duinhoven counts 10–13 retain sub-1.5 m anchors because 32-restart interior-only challenges could not preserve the protected reception, difficult-corner, capacity and room-distance results. Recommended counts remain 19, 15 and 22.

The final joint refinement selected each farm's complete count range as one sequence, so a room that keeps the same gateway allocation does not arbitrarily jump to a different near-tied pattern when the total count changes. It reused the fully scored candidates, forced exact adjacent-room inheritance alternatives into the scorer, and preferred continuity and balanced geometry inside a 0.30 utility-point practical tie. Stable-room gateway movement across all adjacent counts fell from 344.8 m to 113.0 m for Laagveen, 109.5 m to 56.7 m for van Duinhoven and 765.3 m to 250.4 m for Woensdrecht. Exact unchanged-room patterns increased from 90 to 116, 31 to 45 and 35 to 83 respectively. In particular, Woensdrecht counts 16 and 17 now keep the same centered three-gateway Gilts pattern.

A targeted exact-pattern audit repaired the original three A-B-A exceptions at Laagveen counts 15 and 25 and van Duinhoven count 15. A later all-count refinement records one remaining evidence-backed exception at Woensdrecht count 17: copying the count-16/18 Insemination A pair would lose about 0.52 radio points and 8–11 difficult-corner points, beyond the protected tolerances. The release gate rejects undocumented A-B-A changes.

The final stable-spread review then challenged every room/count combination with a shared capacity-compliant spatial catalogue, intermediate spread compromises and exact neighboring-count inheritance. It changed 10 Laagveen, 10 van Duinhoven and 12 Woensdrecht layouts. Laagveen counts 10 and 11 now use the identical two-gateway Gilts pattern at `(6.75, 8.25)` and `(8.25, 24.75)` room metres: the gateways cover both halves while retaining an exact 150/150 modeled sow split. Remaining asymmetric or compact patterns were retained only where spreading them exceeded the protected reception or difficult-corner room-identification tie.

Four residual-continuity passes then re-scored exact room-pattern inheritance from the layouts actually selected by the preceding pass. Exact unchanged-room matches rose from 121 to 122 of 128 transitions in Laagveen, 48 to 49 of 52 in van Duinhoven, and 88 to 94 of 118 in Woensdrecht; stable-room movement fell to 72.9 m, 35.7 m and 192.6 m respectively. Woensdrecht Farrowing A is now identical at counts 19 and 20, and its centered Gilts pattern is identical at counts 20 and 21. The final recommendations are **19, 16 and 22 gateways**.

A final van Duinhoven installation review exhaustively screened every legal one- and two-gateway pattern in the reported rooms and fully rescored the strongest interior compromises. It changed five layouts: count 10 Farrowing B now has at least 2.25 m clearance, count 12 Farrowing A uses the balanced count-13 pair, and counts 13–15 share one centered Insemination position with 3.75 m clearance. Only the count-11/12 Insemination anchors remain near a wall; moving them inward loses more than the protected 3 difficult-corner points. The recommended count remains **16**.

A subsequent exact allocation-plateau review resolves that final installation ambiguity. If a room has the same number of gateways across adjacent total-count options, it now keeps the exact same physical pattern throughout that contiguous interval. In van Duinhoven, the centered Insemination anchor is therefore identical at counts 9–15; the balanced Farrowing A pair is identical at counts 11–16; and the Farrowing B pair is identical at counts 10–13. All remaining unchanged-allocation transitions in this farm now match exactly. Counts 9–12 were fully rescored after the change: the worst radio-batch reduction is 0.958 points at count 10, while the tested difficult-corner scores do not decrease. This is an explicit technician-facing consistency choice for lower-budget plans; the recommended count remains **16**.

Laagveen and Woensdrecht then received the same review in both directions. Every distinct pattern already used in each unstable constant-allocation plateau was tested at every total gateway count in that plateau. This covered 5 plateaus and 10 patterns in Laagveen, plus 10 plateaus and 30 patterns in Woensdrecht. No single pattern passes the full capacity, reception-history, difficult-corner and room-distance safeguards at every count. The existing 6 Laagveen and 24 Woensdrecht transitions were therefore retained as evidence-backed changes caused by the altered cross-room signal field, not unexplained optimizer drift, and the release audit rejects any retained Laagveen transition without matching two-way evidence. The Woensdrecht transitions were later removed by the room-pattern consistency release below.

### Woensdrecht room-pattern consistency release (10 December 2026)

Woensdrecht's lower-floor rooms previously changed more than necessary between neighbouring gateway counts. For example, going from 21 to 20 gateways moved Insemination A for almost no reason, and Farrowing B and Gestation A then changed drastically as well. The Woensdrecht layouts were rebuilt under a stricter rule:

- **One pattern per room and gateway count.** Each room uses exactly one physical pattern for each number of gateways it holds, at every total count. A room's gateways move only when that room's own gateway count changes.
- **One room changes per step.** Going up one gateway, from 15 to 36, adds the gateway to exactly one room and no other room moves. Before this release, 24 room moves happened without a change in that room's gateway count, and 15 steps changed more than one room. Both are now zero.
- **Regular, spread-out patterns.** Patterns were chosen jointly over all counts. They favour evenly spaced, symmetric shapes such as straight centred columns, mirror-symmetric pairs and two-column grids. Every gateway is at least 2.25 m from room edges and main walls; before, the closest was 1.2 m. Each layout was then checked with the full reception-history classifier, fresh and blind batches, both radio ranges, difficult corners and sow loads.
- **Cost.** The recommended count stays at **22** under the same budget rule. At 22 the radio score is 96.88 against 97.13 before (−0.25), and the difficult-corner score is 66% against 71%. Counts 20–36 lose at most 0.9 points, most of them 0.0–0.4. The low counts 15–19, which miss the 100-sow load target anyway, lose 0.9–1.5 points.

Laagveen and van Duinhoven Oss are unchanged by this release.

Each candidate stays at least 0.6 m from walls and room boundaries and at least 4 m from other gateways in its room. The assumed mounting height is 2.25 m. Sows are distributed uniformly in the tagged area and assigned to their strongest same-room gateway. The equipment ceiling is 150 sows per gateway. Centered and staggered rows, arrangements adapted to each room’s occupied shape, and freely adjusted positions competed in the search.

Each of the 60 counts was challenged with two farm-wide placement searches. Together they screened 3,408,515 possible single-gateway moves and tested coordinated alternatives. The later extreme-position review generated another 1,129 counterfactual layouts and fully scored 403 of them. The full classifier checked the finalists. The displayed scores use the established six simulation sets. Layouts above the load target are available for comparison.

Expand **Compare performance by count** in the recommendation card to see the gain curve. The percentage cards show nominal modeled results. The wall-loss slider changes the heatmap.

## Laagveen geometry and capacity

The annotated counts add up to 1,054 tagged sows: 144 in Upper Gestation A, 72 in Upper Gestation B, 240 in Gestation C (Lower Gestation A), 60 in the separately enclosed Gestation C2 strip (Lower Gestation B), 60 in Insemination, 178 in Farrowing and 300 in Gilts. The count drawing therefore resolves the green strip below the 240-sow room, separated from it by a main wall, as a seventh physical tagged room (labelled Gestation C2 on the plan) rather than an untagged service area. Its west edge begins about 5.2 m to the right of the 240-sow room's west wall, leaving the reviewed lower-left exterior notch and an L-shaped combined footprint.

## van Duinhoven Oss geometry and optimization status

The redraw uses the underlying black construction lines as geometry. The translucent source colours are used only to assign a room type, and the revised red-wall PDF is used only to identify which black construction lines are main walls. Sow-occupied tagged areas are stored separately from circulation and service geometry. At the bottom of Gestation A, the long narrow gang rises around the top-left corner of Insemination and continues above that room as a stepped Z-shaped passage. Insemination begins at the same vertical level as the long gang. A separate narrow vertical passage—with main walls on both sides—continues downward immediately to the left of Insemination; the remaining white space below the long gang is not part of either passage. Beside Gestation B, the main wall continues vertically through the gap above its top-right corner and crosses the narrow passage at the adjoining stable's lower edge. That passage, the central gang—with its closed main-wall end on the right—and external/service strips remain visible for installation context but are excluded from tagged coverage. Farrowing B has an L-shaped sow-occupied polygon, followed by a separate narrow non-tagged hallway along its upper-right edge; the detached utility house and dimension line are not part of the room.

### Woensdrecht signal-leakage fine-tune (11 December 2026)

The heatmap showed spots where a neighbouring room of a different type has the strongest signal. The clearest case was the top Insemination A gateway, whose signal dominated a strip of Gestation A at 22 gateways and at every lower count down to 15. Every gateway that dominates part of a neighbouring room of another type was reviewed. Gateways were nudged only where all of the following hold at every count that uses that room pattern:

- the leaked area shrinks;
- reception stays the same;
- no gateway goes above the 100-sow target;
- the consistency rule still holds (one pattern per room and gateway count).

Results:

- At the recommended **22 gateways**, the leaked area falls from 51 m² to 22 m².
  - The Gestation A strip leaked by Insemination A disappears.
  - The two Insemination A gateways now stand almost in a centred column, 1.7 m and 0.75 m from where they were.
- Reception is unchanged.
- Room-type identification at 22 rises from 94.05% to 94.48%.
- Across 15–25 gateways, the leaked area falls by 52–100%. Changes stay within 15–25 gateways; larger plans are unchanged.
- What remains at 22 is a narrow strip along the wall-less boundary between Farrowing B and Gestation A. Removing it would cost reception or load balance.

## Woensdrecht geometry and optimization

The Woensdrecht redraw treats the pink source lines as dimension rulers, not room boundaries or walls. It uses one physical drawing scale of 7.5 SVG units per metre: the lower envelope is 975 by 240 units for 130 m by 32 m, and the upper Gilts room is approximately 75 by 413 units for 10 m by 55 m. The source PDF is visually stretched by different amounts in its assembled plan sections, so its raster aspect ratios are not used as a metric scale. The upper Gilts room's top-left boundary follows the underlying construction line through the short stepped/T-shaped return instead of the approximate blue colour box. The left edges of the Gilts room, the office/technical block below it and Insemination B are all fixed at the same drawing coordinate (`x = 641`), forming the reviewed straight wall line. Untagged stable areas on both sides, the central cross-passage and the access/technical context below it remain visible for installation orientation but are excluded from tagged coverage.

The lower building envelope is drawn at the stated 130 m by 32 m proportions. From left to right, it contains Farrowing A (110 sows), Farrowing B (208), Gestation A (256), Insemination A (198), a narrow central service passage, Insemination B (168), Gestation B (448) and an untagged service area. The bottom-right corner of Insemination A follows the reviewed stepped/T-shaped recess. That recess continues across the narrow central passage and is outside the building footprint, rather than a service-filled rectangle; the adjacent main walls and construction outline are snapped to the same geometry. Together with the upper Gilts room (400), the seven tagged rooms contain 1,788 sows.

The top stepped/T-shaped Gilts corner is shared exactly by the tagged-room polygon, construction outline and main-wall overlay. The room and wall model therefore use the same snapped coordinates rather than the rough colour annotation or hand-drawn red stroke.

## Willemsen and Vossen

Willemsen has 2,816 tagged sows in 13 rooms. The upper rooms use the supplied 48 m length. Lower Gestation D/E and Insemination, left of the plan arrow, use 65 m; the rooms to the right use 48 m. Every lower enclosure starts at the Verbinder; the 65 m group extends farther downward than the 48 m group. Individual untagged rooms now follow the source boundaries rather than a generic envelope. Unlabelled widths are proportional estimates from the supplied plan. No main walls are modeled.

Vossen contains one 144 m × 62.3 m Gestation room with 2,300 sows and no modeled main walls. Since there is no competing tagged room type, the planner shows room-type identification as N/A.

### Optimized layouts (11 December 2026)

Both farms were optimized with the same radio model and rules as the other three farms:

- gateways stay at least 1.5 m from room edges and 4 m apart within a room;
- sow loads come from the strongest same-room gateway (target 100, limit 150);
- each room keeps one fixed, regular pattern for each of its gateway counts (mirror-symmetric unless the radio model clearly needs otherwise), and going up one gateway changes exactly one room;
- the count is the one with the best radio score after subtracting 0.5 points per gateway, among counts meeting the 100-sow target.

The results:

- **Willemsen (26–44): 32 gateways recommended.** Gestation A, B and C each have four gateways in a centred column, and every other room has two. Farrowing C and Gestation F are narrow rooms side by side with no wall modeled between them. At 31 gateways Farrowing C has only one gateway, and room identification at its ends suffers. The recommendation is therefore 32 rather than the 31 that an unconstrained plan would allow.
- **Vossen (16–36): 24 gateways recommended.** The plan is three even rows of eight, with the busiest gateway at 98.6 sows. Reception is already 100% at every count, so the recommendation is the first count where every gateway stays at or below the 100-sow target. 23 gateways would need an exactly equal share for every gateway.

Both farms use one fixed balanced pattern for every room/gateway-count pair. Increasing the total by one changes only the room receiving the new gateway; all unchanged rooms keep exactly the same coordinates.

The 11 December current-model rebuild discarded the earlier numeric-index catalogues, regenerated every reference and full score, and fingerprinted the executable model, candidate coordinates and demand grid. The audit now rejects a payload if its candidate count, candidate IDs, model fingerprint or exported coordinates differ from the current geometry. The clean rebuild changed Willemsen's all-count allocation path but retained the **32-gateway** recommendation; Vossen reproduced every existing layout exactly and retained **24 gateways**.

## Koen van Limpt

Koen van Limpt has five tagged rooms with 1,443 sows: upper Gestation A (967), Insemination (64), Farrowing (300), lower Gestation B (60) and lower Gilts (52). The upper building is scaled to 161.3 m × 31.6 m. Gestation A and Insemination are stepped rooms that share an open boundary. The lower tagged rooms are 9 m × 14.4 m and 6.5 m × 14.4 m, with no internal partitions. Untagged lower pens and the central gang remain visible for installation context.

The upper building and the lower barn are **separate buildings, placed as drawn**, about 17.7 m apart at the same drawing scale. Each building's outer perimeter is a main wall. No internal main walls are modeled.

### Optimized layouts (12 December 2026)

Koen van Limpt was optimized with exactly the same model and rules as Willemsen and Vossen. **The range is 12–30 gateways.** The budget rule's best balance is 18:

- Gestation A has a 2 × 5 grid;
- Insemination has 2 gateways, Farrowing a row of 4, and Gestation B and Gilts one each;
- the busiest gateway serves 99.0 sows.

### Less leakage across the open Gestation A / Insemination boundary

Gestation A and Insemination share a stepped boundary with no wall. In the first plan the lower Insemination gateway stood 1.7 m from Gestation A, so its signal was the strongest one in about 66 m² of Gestation A. A follow-up review relaxed the regular-pattern preference in these two stepped rooms and penalized such leaked spots. Every change was confirmed with the full classifier evaluation.

- **At 18 gateways:**
  - the lower Insemination gateway moved 1.5 m away from Gestation A, and Farrowing's first gateway moved 1.5 m towards the passage;
  - Gestation A's leaked area fell to about 54 m², and room-type identification rose from 95.57% to 95.93%;
  - every gateway is now at least 2.75 m from walls and room edges.
- **At 19 gateways**, Gestation A gets its eleventh gateway first, in the step area beside Insemination. The other rooms get more coverage only from 20.
  - Gestation A's leaked area falls to about 22 m², and short-range room-type identification rises to 97.1%.
  - Gestation A's gateways are rearranged between 18 and 19. Keeping the 18-gateway grid and adding one gateway at the step scored lower.
- **From 22 gateways**, Gestation A's twelfth gateway keeps the leakage low. The radio score is 0.5–1.1 points above the first plan at 19–30.

The cost is at 15–17 gateways (0.3–0.4 points lower). There Farrowing has only three gateways, so the Insemination gateway also has to cover the passage side.

**Recommended: 19 gateways.** Room identification in the Gestation A / Insemination corner matters to the farm team, so 19 is shown as the best balance; the budget rule alone would pick 18.

At 19, Gestation A's step-area gateway raises difficult-corner room identification:

- nominal range: 79.2%, against 77.6% at 18;
- short range: 84.0%, against 78.3% at 18.

The overall score is 97.73 at 19 against 97.66 at 18.

## Files

- `index.html` contains the accessible page structure.
- `styles.css` contains the responsive layout and visual design.
- `optimized_layouts.js` contains the generated Laagveen layouts.
- `van_duinhoven_oss_layouts.js` contains the generated van Duinhoven Oss layouts.
- `woensdrecht_layouts.js` contains the generated Woensdrecht layouts.
- `willemsen_layouts.js` contains the generated Willemsen layouts.
- `vossen_layouts.js` contains the generated Vossen layouts.
- `koen_van_limpt_layouts.js` contains the generated Koen van Limpt layouts.
- `app.js` contains the farm switch, redrawn geometry, wall-aware heatmap, distance guides and decision logic.

The offline optimization scripts and private source drawings are intentionally not required by, or included in, this public website repository.

No external libraries, fonts, trackers or network requests are used.

## Model interpretation

- Signal strength uses distance, a nominal 2.25 m gateway height, a representative 0.70 m tag height, room clutter and an assumed loss for every reviewed main-wall crossing.
- Physical distance is scale-aware: exact block/room dimensions for Laagveen and van Duinhoven, the verified 7.5 drawing-unit/m scale for Woensdrecht, supplied longitudinal dimensions plus drawing-derived widths for Willemsen, 144 × 62.3 m for Vossen, and a uniform 6.683 drawing-unit/m scale for Koen van Limpt. Drawing coordinates are still used to count reviewed main-wall crossings.
- Room-type identification uses repeated eight-scan gateway detection and RSSI histories. The displayed overall score includes the difficult 10% of locations instead of hiding them behind easier areas.
- The heatmap shows the dominant room-type signal at each location. Hue identifies Gestation, Insemination, Farrowing or Gilts where present; saturation indicates strength and close contests are muted.
- The gateway count and display layers are interactive for all six farms. The wall-loss control is disabled where no main walls are modeled.
- Results are screening estimates. Real antenna patterns, tag sensitivity, mounting height, animals, equipment and wall materials still require an on-farm calibration survey.

## GitHub Pages deployment

The website is served directly from the repository root with GitHub Pages as plain static files.
