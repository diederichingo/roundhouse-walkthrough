# Roundhouse walkthrough v1 — assumptions

Every item below is an assumption used in the 3D model. Confirmed dimensions come from the Option B B-sheets and `/workspace/roundhouse/dimensions.md`. Assumed items are also listed in the walkthrough UI.

## Instructed assumptions (from the build brief)

- House, utility and the kitchen under-sill walls are a **250 mm sandwich**: 150 mm timber frame with insulation and up to 50 mm cob/plaster skin each face, centred on the centreline, on the 400 mm plinth (75 mm reveal each side). Confirmed by Roundhouse Control, 25 Nov 2026. The outer finish is still called cob/plaster.
- Curved inner wall: **200 mm × 2 355 mm (unconfirmed / CHECK)** — 100 mm frame + 50 mm skin each face, flush with the 200 mm plinth, from plinth top (20 mm AFF) to the outer head-plate soffit (2 375 mm AFF). **100 × 50 sole on DPC**, **100 × 50 head** (closing plate, not tied to the roof), **100 × 100 × 2 355 mm** full-height end post on the plinth. Intermediate 100 mm studs are not added (battens do that work; CHECK if Joshua adds 100 × 50 studs later). Interior partitions that are not this wall stay 2 200 mm.
- Kitchen window: **900 mm wide × 1 100 mm high**, sill **1 200** (size and sill still assumed), against the N post, above the counter. The window top is the confirmed **2 300 mm**. The kitchen sill rail top is the confirmed **1 185 mm AFF** (100 mm rail; cob under the rail is 715 mm from the sole).
- Finished floor level: **180 mm above grade** (drawn provisional in the plan).
- Green sandwich roof panel thickness: **60 mm**, measured normal to the 7° plane.
- Window / door frame depth: **70 mm**.
- Site: **level** (no topography in the drawings).

## Further assumptions made to build the model

- Unfounded interior partitions (bathroom / bed wall, shower / closet wall, closet sides) stay **2 200 mm** high above FFL. The curved inner wall is **2 355 mm** from the plinth (top 2 375 mm AFF), unconfirmed.
- Unfounded partition thickness: **100 mm**.
- Closet and bed blocks follow Els’s floor-plan sketch, converted from the same sketch coordinates used on A-07 / B-06. The drawings say that furniture is **not to scale**; positions are therefore indicative.
- Bed height: **450 mm**. Mattress / bed simple block, no bedding detail.
- WC, bidet and basin: simple white blocks / bowls, **400 mm** high, ~**400 mm** plan size, at the sketch points.
- Shower tray: **50 mm** high, plan from the sketch.
- Stove: **900 mm** high (as already assumed on B-09).
- Counter depth and length: from the sketch conversion; a 50 mm worktop on a 850 mm carcass.
- Garden French doors: two leaves, split **56 % / 44 %** (already marked assumed in the drawing scripts), both open **inward** to 90°.
- Back door: leaf **70 %** of the 1 330 mm clear opening, fixed side-light on the south part of the unit; hinge on the north jamb; opens **outward** to 90° (as drawn).
- Utility south door: opening height **2 100 mm** (dimensioned on B-13); leaf hinged on the west jamb (SW post); opens outward to 90°.
- Window operation: windows are **fixed glass** (opening type is not in the drawings). Only doors animate.
- Fitting gap **15 mm** each side of each unit, as drawn (fabricator still to confirm).
- Upper closing: non-load-bearing **250 mm sandwich** (unconfirmed / CHECK) from the head-plate soffit/top up to the roof underside minus the **20 mm** slip joint, following the 7° plane with y. US 150 × 50 (was 100 × 50), 150 mm across the wall, with skins on both faces.
- Mullions: modelled with the drawn radial taper (30 mm inside, 55–72 mm outside, 150 mm deep).
- Knee braces: **100 × 100 mm**, 45°, legs **600 mm** to the member centreline. Along the sloped main beams the uphill brace is longer (cut to the 7° soffit). Radial braces at E / W / corners / extension meet the **purlin soffit**; along-wall braces at E / W and the N–S braces at N / S / centre meet the **main-beam soffit**.
- Post bases: 100 mm galvanised stand-off, as drawn. Corner pads top **50 mm above grade**. Centre pad top flush with FFL. Extension pedestals top level with the 400 mm plinth.
- Roof covering is **green sandwich panels** (as written on the B-sheets and in the project plan), not polycarbonate. Colour is a generic mid-green; the RAL shade is still to pick with the supplier. Panel ribs are a light procedural texture, not a manufacturer profile.
- Solar array (8 × 600 W) is **not modelled**; the layout is not in the drawings.
- Gutters, downpipes, flashings, DPC, lath and insulation are not modelled.
- Earth floor: a simple packed-earth colour inside the plinth, no layer thickness shown above FFL (FFL is the walk surface).
- Interior fill light is added so the rooms are readable when the sun is low; it is not a real lamp.
- Sun position: NOAA-style solar algorithm for **40.17° N, 7.17° W** (Penamacor). Clock time is **Europe/Lisbon** (WET, UTC+0, in winter; WEST, UTC+1, last Sunday of March to last Sunday of October). Atmospheric refraction is a simple correction; it is not a full SPA.
- First-person eye height: **1.70 m** above FFL. Collision radius **0.22 m** against walls, posts, the curved wall, the utility, the counter, the stove, closets and the bed.
- Walkable ground is treated as flat at FFL inside the house and utility, and at grade outside (180 mm below). The model does not step the player up the 180 mm plinth edge; a short ease is applied at door thresholds so the walk-through stays smooth. (Assumed control convenience.)
- Window / counter clashes are evaluated in plan and elevation. The kitchen window (sill 1 200 mm, assumed) sits 300 mm above the confirmed 900 mm worktop, so that pair is clear. Other windows (sill 400 mm) do not overlap a kitchen counter in plan.

## World axis mapping (v1b, corrected)

Drawing coordinates are x east, y north, z up, as on the B-sheets (N at the top of the floor plan, utility to the east, garden doors to the west, low roof edge to the south).

three.js world mapping used in this walkthrough:

- **+X = east**
- **+Y = up**
- **−Z = north** (+Z = south)

So drawing (x, y, z) maps to world (x, z, −y). This is the convention that puts **east on the right** of a camera looking north, matching a person standing in the house. An earlier version used +Z as north, which left-right mirrored the view: in a photograph from the south-east the utility appeared on the west side of the frame.

The sun azimuth is measured from this same north (−Z), clockwise, so 0° is north, 90° is east.

## Roof raise (final, 25 Nov 2026)

`ROOF_RAISE = 0.200` m (exactly 200 mm). Source: Roundhouse bot, final, 25 Nov 2026, synced to `geometry_report_B.txt` and `extension_report_B.txt`.

Heights above FFL (7° slope; UI values are rounded to the nearest millimetre):

- Roof underside: S wall 3 110 mm, centre 3 724 mm (model 3 723.9), N wall 4 338 mm (model 4 337.8)
- Main-beam soffit, all four beams (x = −5, 0, +5, +9 m): S wall 2 670 mm, centre 3 284 mm (model 3 283.9), N wall 3 898 mm (model 3 897.8)
- Eaves (roof underside, at y = ±6 200): S 2 963 mm (model 2 962.7), N 4 485 mm (model 4 485.2)
- Brace undersides: S inside 1 999 mm, E/W 2 613 mm, N 3 227 mm, outdoor S corners 1 877 mm
- Head plate 2 375–2 475 mm, windows 400–2 300 mm, door-head line 2 375 mm, utility plate 2 650 mm
- East-beam to utility plate: SE gap 315 mm, NE gap 560 mm. FFL stays 180 mm above grade.

`geometry_report_B.txt` states the rounded wall/centre underside figures (3 110 / 3 724 / 4 338). `extension_report_B.txt` gives the unrounded model (3 723.9 at y = 0, which rounds to 3 724) and notes that heights depend only on northing, so every main beam including x = +9 matches at the same y.

Raised together: the roof structure and all roof posts (house ring, centre, corners, and the three east-extension posts) — beams, purlins, sandwich panels, and brace tops and feet.

Not raised: cob walls, the head plate (top 2 475 mm, soffit 2 375 mm), openings (back-door head 2 360 mm, garden doors 2 330 mm, windows 2 300 mm), plinth, foundations, and the utility top plate (2 650 mm). FFL stays 180 mm above grade. The cob upper closing simply fills the extra gap up to the raised roof underside (minus the 20 mm slip).

## Confirmed: kitchen counters (25 Nov 2026)

Kitchen counter height is **900 mm** above the finished inside floor, for **all kitchen counters**. Confirmed by Tom, 25 Nov 2026. This is no longer an assumption. All window tops stay at **2 300 mm**. The kitchen-window sill remains **1 200 mm**, assumed, leaving a 300 mm wall/apron above the worktop.

## Rev 2026-11-25f (final)

Roof plan **16.5 × 12.4 m**: x from −6 000 to +10 500 mm, y ±6 200 mm. Main beams, eave purlins and the panel edge are flush at y = ±6 200 (200 mm past the end-post centrelines). Eave purlin centreline ±6 125 mm. No steel end-post caps; every roof post has a 60 × 100 × 120 mm tenon into the beam.

East overhang **1.5 m** past the beam at x = +9 (roof edge at x = +10 500). Confirmed (Tom, 25 Nov 2026). The 600/600 45° E–W braces under that overhang match the west eave.

Eaves (roof underside): south **2 962.7 mm** (rounds to 2 963), north **4 485.2 mm** (rounds to 4 485) above FFL. Wall underside figures are unchanged (3 110 / 3 724 / 4 338). Utility SE gap under the east beam remains **315 mm**.

Utility posts: wedged through-tenons, plates over the post tops, no utility pegs.

Structural timber: **Douglas fir, C24 or equivalent**. Moisture content and treatment are still open. Sandwich panel product is still to pick.

The outdoor SW / SE / SE-ext N–S brace underside of **1 877 mm** was accepted by Tom (25 Nov 2026) and is not treated as a drawn clash.

## End-post level braces (rev f detail, 25 Nov 2026)

The 12 level (E–W) braces on the six end posts (SW, SE, NW, NE, SE-ext, NE-ext) sit flush with the outer post face (the outer 100 mm band, y 6 000–6 100, mirrored on the south) instead of being centred on the post. That gives 50 mm bearing under the eave purlin (CL ±6 125). Shop lengths are unchanged (600 mm legs). Each of those 12 brace heads is fixed to the eave purlin with a galvanised steel angle, approx. 90×90×65 mm (size approx.). This came from Roundhouse Control; the B-sheets in `drawings_optionB/` had not yet been regenerated with this note when the walkthrough was updated.

The S inside brace underside of **1 999 mm** is accepted by Roundhouse as **2.00 m** (within tolerance). The height label remains visible.


## v1h — scale figures, bed size, living room

- A 1.80 m woman (about 60, slim, white hair, red dress) stands on the finished floor in front of the kitchen counter near the kitchen window, facing the counter. Label: `1.80 m`.
- A 1.70 m woman (about 40, brown hair, leopard print) stands in the free floor of the bathroom, to show room to move. Label: `1.70 m`.
- The bed mattress footprint is set to exactly 1.40 × 2.00 m (head against the closet, east side against the bathroom partition), about 480 mm high. On Els’s furniture sketch it had been about 1 515 × 1 788 mm × 450 mm high (the sketch is noted as not to scale). Label: `1.40 x 2.00 m`.
- The living room is only a two-seat couch (about 1 600 × 850 × 800) and a coffee table (900 × 500 × 400), typical furniture for a sense of space, not from the drawings. It sits in the south-west bay, south of the path to the west garden doors. The Eames ottoman was removed in v1i; the Eames lounge chair was removed in v1k. There is no chair or armchair in the living area. The walkway from the couch to the garden-door south jamb is 800 mm.


## v1j — sandwich walls (Roundhouse Control, 25 Nov 2026)

Walls are no longer solid cob. Source: `drawings_optionB/wall_buildup_proposal.md`.

- House bays, utility and the kitchen under-sill: **150 mm frame + 50 + 50 mm skins = 250 mm**, covering the 200 × 200 mm posts (25 mm cob cover each side; posts are not proud of the wall). 25 mm proud of the 150 mm frame, with 25 mm cob over the post face.
- Window frames **70 mm**, sitting in the 150 mm timber frame, not the full 250 mm. About 50 mm cob/lime reveal and 40 mm timber each side. The proposal flags that 70 mm does not span 250 mm, so a lining or deeper frame may be needed (CHECK).
- 13 big + 2 small windows have **no under-sill sandwich**; a 15 mm packer sits on the sole. The walkthrough keeps the assumed 400 mm sill, so there is a 15 mm gap between packer top (385 mm) and sill. The kitchen window keeps the under-sill sandwich; its sill stays at the assumed **1 200 mm** (the proposal notes a sill rail top of 1 185 mm AFF).
- Insulation product is still CHECK (candidate A, 150 mm expanded cork, preferred). The 50 mm skin is the example maximum (CHECK with Matilde).
- Upper closing is the same **250 mm sandwich** (unconfirmed / CHECK): the US member changes from **100 × 50 to 150 × 50**, 150 mm across the wall, flush with both faces of the 150 mm head plate (previously 25 mm shy of each face). Skins (≤ 50 mm) on both faces. The 20 mm slip joint stays; laths and skins stop short of the moving roof. Skins and cavity run past the head plate so it is not a cold band. Position is unchanged (centred on R = 5.0, from the head-plate top at 2 475 mm to the roof underside minus 20 mm). The closing is non-load-bearing and is built around the main beams and the along-wall braces; beam bearing stays on the posts.
- Head-plate remains 150 mm; the skins project 50 mm past it and continue to the roof, by design. Knee braces on the ring posts pass through the 25 mm cob that covers the inner post face — a local stop in the skin, not a structural clash.
- Inner wall height is **2 355 mm** from the 20 mm plinth (top 2 375 mm AFF), with a 100 × 50 sole on DPC, a 100 × 50 head and a 100 × 100 full-height end post, all unconfirmed / CHECK.


## v1k — living room is couch and table only

The Eames lounge chair was removed. The living room is only the two-seat couch and the coffee table. No other chair or armchair remains in the living area (Els’s furniture sketch had none). Everything else from v1j is unchanged.

The living-room Eames lounge chair was already removed in the first v1k commit. This follow-up adds the interior ceiling (CHECK / unconfirmed), from `drawings_optionB/wall_and_roof_buildup_proposal.md`.

- 150 mm insulation under the green sandwich panel, between the purlins, interiors only (house and utility). Not on the outdoor overhangs or the open east covering.
- 50 × 200 ceiling joists running N–S between the purlins, flush with the purlin soffit, at 609 mm centres in the house (16 lines, bays 1–6, plus short lookouts in the eave caps) and 550 mm in the utility (5 lines, bays 2–3).
- T&G (~20 mm) running E–W, soffit 20 mm below the purlin soffit: about **2 905 mm** AFF at the south inner face, **3 504 mm** at the centre, **4 118 mm** at the north wall centreline (the inner face at y = +4 875 is **4 102 mm**). Stops 20 mm short of the upper closing and is not fixed to the wall.
- Main beams stay fully visible below the ceiling. 240 mm of beam hangs below the purlin soffit; with the 20 mm T&G that is 220 mm of visible beam below the ceiling soffit at the south wall CL (beam soffit 2 670 mm).
- Insulation product in the roof: wood-fibre batts or unfaced Volcalis preferred (CHECK). Joist hangers / screw fixings: Connections CHECK. T&G species / finish: Joshua.


## v1l — Roundhouse answers to the v1j clash items

- Kitchen sill rail top is **1 185 mm AFF** (confirmed). The window sill (frame bottom) stays at the assumed **1 200 mm**. The 100 mm rail sits in the 150 mm frame (bottom 1 085 mm); cob under the rail is 715 mm from the sole top (370 mm). A 15 mm intended fit gap (shims + sill tape) sits between the rail and the frame, the same as the other windows.
- The 15 mm gap between the 15 mm packer (top 385 mm) and the 400 mm sill is an **intended fit gap** (`FIT_GAP`, shims + weather/air seal and sill tape on the packer). It is not a mismatch, and the packer is not thickened to 30 mm.
- The cob skin **thins or stops at the posts and knee braces**. The 200 mm posts stay 25 mm proud of the 150 mm frame; the timber is left **exposed** (or lime-washed), not wrapped in cob. Knee braces are not wrapped either (trapped moisture, awkward drying).


## v1m — close the wall to the beam; ceiling insulation inside; brace collars

- The v1j didactic section cut just east of the S ring post (1.20–3.60°) was a through-hole in the wall, and the upper closing had been stopped in each ring-post sector, leaving a see-through gap under the eave beam (the post stops at the beam soffit). Both are closed: the sandwich is continuous around the perimeter, and at each ring post the skins meet the beam and the sandwich continues from the beam top up to the 20 mm roof slip. Window frames now fill the opening so they meet the posts and mullions. Post faces below the beam stay exposed / lime-washed.
- Tom decided the roof insulation goes **inside**. The T&G ceiling is kept; the insulation-location CHECK is dropped. Product (wood-fibre / Volcalis preferred) and joist hangers remain CHECK.
- The four interior E–W brace heads at the centre purlin (tops 3 574 mm vs T&G 3 504 mm) pass through a trimmed opening with a timber collar. That clash is cleared.
- US studs are **50 mm** in the plane, 150 mm across the wall. The two studs that left 23 mm bays at the E/W ring posts (88.3° / 271.7°) are omitted, as is the 0° stud; count **50**.


## v1n — Roof off and Structure only view toggles

No geometry change. Two view toggles, usable in Orbit and Walk, and combinable: **Roof off** hides the roof panels, membrane, T&G, ceiling joists, brace collars and roof insulation so you can look down into the rooms (walls, furniture and figures stay). **Structure only** shows the timber frame (posts, main beams, purlins, braces, joists, studs, plates) and steel connectors, coloured by member type, with a compact legend; cob/plaster, insulation, panels, glazing, doors, furniture and figures are hidden. There are no rafters in this roof (purlins and panels). Turning a toggle off restores the previous view.


## v1o — south gutter at the low eave (ASSUMED)

The roof plan and overhangs are unchanged. They already match Control’s description: **1.2 m** N/S from the wall centreline (roof y = ±6 200 mm, wall CL y = ±5 000), **1.0 m** west (roof x = −6 000, wall CL x = −5 000) and **1.5 m** east of the beam at x = +9 000 (roof edge x = +10 500).

South gutter only, all figures **ASSUMED**:

- **150 mm half-round**, pre-galv zinc, hung on rise-and-fall fascia brackets at about 800 mm centres from the flush south eave purlin / panel edge. A box gutter was not used, because the purlin, main-beam ends and panel edge are already flush; hanging a half-round keeps the roof geometry unchanged.
- **Fall 3 mm/m** toward three **100 mm** circular downpipes that run to a shoe just above grade:
  - SW corner post, **x = −5.00 m** (west of all south windows);
  - SE corner post, **x = +5.00 m** (east of the bathroom windows, west of the utility);
  - SE-ext post, **x = +9.00 m** (drains the east overhang).
- Crowns (high points) at **x = 0** (15 mm above the outlets; in front of the solid south cob between the living and bedroom windows) and at **x = +7.00 m** (between the SE and SE-ext pipes). Short falls from the west stop-end (x = −6.00) and the east stop-end (x = +10.50) into the nearest pipe.
- The gutter hides with **Roof off** and is hidden in **Structure only** (rainwater goods, not frame or structural connectors).
- Saved cameras at the four south-facing big windows, standing **1.65 m** AFF and **1 m** back from the glass, looking out: South window 1 (living, SW, bay 24), South window 2 (living, SSW, bay 25), South window 3 (bedroom, SSE, bay 2), South window 4 (bedroom / bathroom, SE, bay 3). The two small bathroom windows (bays 4–5) face more south-east and were not given cameras.

Plan rev 2026-11-26g (utility door, kitchen wall, garden doors, etc.) is not in this version.


## v1p — plan rev 2026-11-26g

Walkthrough updated to the B-01–B-15 and project-plan revision of 26 November 2026 (rev g). The roof plan and the south gutter are unchanged (overhangs already 1.2 m N/S, 1.0 m W, 1.5 m E of the x = +9 000 beam). Downpipes at x = −5.00 / +5.00 / +9.00 were re-checked against the renumbered south openings; they still clear the glazing and the garden doors (the SW pipe is at the south eave, not beside the west garden doors).

### Implemented from the plan (items 1–12)

1. Utility door on the north wall of the utility (drawing y = −600, world z = +0.60): 800 mm clear / 880 mm opening, hinged on the east jamb, opening out (north, into the 806 mm gap). Leaf height **2 100 mm ASSUMED**. Drawn clearance to the back-door swing is 218.9 mm ≈ 219 mm. Indoor battery and inverter (sizes **ASSUMED**: inverter 500 × 240 × 700, battery 700 × 300 × 800) sit on the west wall with 1 m clear in front.
2. Straight cob kitchen wall, 1 100 mm high, front face on the 4.70 m chord, 2.59 m long, centred on the N post, with a 20 mm compressible strip at the post. Plinth rim widened inside to 500 mm over 1.95 m, inner face on the same chord. Counter 600 mm deep (**ASSUMED**) × 900 mm high (confirmed). Gas hob 600 × 520 mm (**ASSUMED**) under window 15.
3. Garden doors open outward.
4. Bay order from the S post: big window 1, big window 2, 300 mm cob pier 3, small windows 4 and 5. Bathroom curtain on a rail from the partition end to pier 3 (rail height 2 200 mm **ASSUMED**, cloth hangs to 200 mm AFF **ASSUMED**). The line is a diagonal to the pier, not a continuation of the partition to the ring (that would meet window 2) — CHECK with Els.
5. Kitchen window 15 west of the N post, 180–192.7°, 900 × 1 100. B-15 dimensions the sill at ≈ 1 260 (160 mm above the 1 100 shelf), so the head is 2 360. That is 60 mm above the previous confirmed 2 300 window-top rule. Implemented as drawn on B-15. Leftover plan wording still says window 1 200–2 300 / rail 1 185.
6. High window 970 × 1 190, sill 2 600, head 3 790, two top-hung outward sashes. Rod winder **ASSUMED** (16 mm). 50 mm west trimmer. US studs omitted in the opening. HW lining vs the N knee brace is a CHECK (≥ 50 mm).
7. Utility walls close up to the main roof with a 20 mm slip (under the covering on N/S/W, under the x = +9 beam on the east). No separate utility roof or ceiling; house T&G, joists and insulation stay.
8. East wall is the installation wall: 150 × 50 studs at most 450 mm, noggings at 550 / 1 000 / 1 500 / 2 000, 22 mm ply inside. A 50 mm cob/lime weather skin is kept on the outside (the wall is an exterior face). The plan says “a proper timber wall, not cob” — read here as the structure; the outside skin is the same as the other exterior walls. Hung boiler up to 150 L (size **ASSUMED** 500 × 500 × 1 200) and a gas geyser at the south end (size **ASSUMED** 350 × 250 × 700) with shelves under it. Geyser to battery 2.4 m centre to centre (one value since rev h). B-13 has said 2.4 m since rev h; the 2.6 m figure was rev g only and is stale.
9. Ledge: 150 mm board, 28 mm thick (within the 27–30 mm range), top at 1 200, on the bed-side face of the curved inner wall, about 3.83 m, in mitred lengths. Working assumption / CHECK with Els (which wall/face).
10. Text clean-up only (Option A leftover wording in the plan). Not a 3D change.
11. Low Ø100 sleeved closable inlets (V1–V4) in bays 13, 16, 6 and 7 at 450 mm AFF; shower fan / lined vent F1 high in bay 8 at 2 700. External cowl on F1 is **ASSUMED** 160 mm square.
12. Central beam: C24-graded pine at the same section is fine; no round or ungraded poles. Label only; no geometry change.

### CHECKs to confirm (not silent guesses)

- Window 1 west sash at 90° inward vs the S inward knee brace (plan: about 65 mm) — CHECK with Els and Joshua.
- High-window east lining vs the N inward knee brace (plan: ≥ 50 mm).
- Bed-area closet vs window 1 (the sketched closet stays by the bed / partition, not in front of the window).
- Curtain line (partition end to pier 3).
- Kitchen window 15 head 2 360 vs the 2 300 rule (implemented as B-15).
- Geyser-to-solar distance 2.4 m centre to centre (rev h / i / j; the old B-13 2.6 m was rev g only).
- Ledge wall/face with Els.
- Installation-wall exterior finish (cob skin vs “not cob”).

Saved cameras: kitchen (straight wall and high window), utility door, south windows 1 and 2 (new numbering, east of the S post), and south windows 24 and 25 (living SW / SSW gutter views). Living room remains couch and coffee table only.


## v1q — plan rev 2026-11-26h / 2026-11-26i, and walls closed to the ceiling

One release covering Control's rev h answers, Tom's instruction that every wall must close to the T&G, and the rev i correction of the utility east wall. Drawings: B-01–B-15 rev 2026-11-26i (authoritative). Roof plan, overhangs and the south gutter are unchanged.

### Rev h items

- Kitchen window 15: window 1 200–2 300, rail top 1 185 (85 mm above the 1 100 shelf), 15 mm fit gap. The 2 360 on B-15 (rev g) was wrong.
- Geyser to battery 2.400 m centre to centre (one value; B-13 has said 2.4 m since rev h). Kit sizes ASSUMED. Inverter sits next to the battery, not on the 2.4 m datum.
- Utility ceiling: two 50 × 200 trimmers UTR-N / UTR-S about 2.86 m just inside the N/S closings; W end on a hanger to a W edge joist (x ≈ 6.14), E end on the x = +9 beam; N–S joists ~600 c/c, split at the mid purlin; T&G and insulation over the utility interior, sloped 7°. Rev h specified a 10 mm shadow gap; Tom asked for no visible gaps, so T&G closes to the linings (2 mm).
- Ledge: 150 × 30 board, 3.75 m long (equal setback from the earlier ~3.83 m polyline), on six node studs 100 × 50 at ~553 c/c, eight brackets (six studs + centre post + IW-ES). Wall/face still CHECK with Els.
- Utility north door: 800 × 2 100 clear, rough opening 880 × 2 140; UDH 150 × 100 flat, underside 2 140, top 2 240; two cripple studs 150 × 50 × 310 from 2 240 to the plate underside 2 550; 40 mm linings.
- High window as a factory unit (frame, mullion, two sashes, hinges, winder gearbox on the unit). West trimmer remains site framing around the unit.
- Window 1 restrictor at 90° on the west (S-post) jamb, interior, galvanised, about 65 mm clear of the S brace (CHECK).
- Installation studs: four 150 × 50 at 400 c/c, bays 275 / 350 / 350 / 350 / 275 between the post inner faces (1 800 mm); noggings flat, tops at 550 / 1 000 / 1 500 / 2 000; boiler rails doubled 900–1 000 and 1 900–2 000 in bays 1–2.

### Rev i — utility east (installation) wall

Replaces the rev h “boards on battens, no cob” build. Tom wants the utility to look like the building: no boards on battens outside. Outer face is a rendered cob look, flush at CL+125 like the other utility walls: 25 × 8 laths at 40 c/c nailed to the 150 mm frame, then a cob/clay skin and lime render, 50 mm including the laths (about 35 cob + 7 lime). Inner face is 22 mm ply at CL−97, with ~22 × 30 timber stop beads at the two inside corners (~2.6 m each, up to the ceiling). Upper E closing is the same stack, plus one 25 × 38 batten per bay (4 pcs ~350 long) because the upper bays are wider than 400 mm. No laths on the inside.

### Walls closed to the ceiling (Tom)

Els reported visible gaps where walls and coverings stopped short of the T&G. Tom: every wall and everything in it must close fully to the underside of the ceiling or roof, with no gaps. The 20 mm structural slip under the roof covering is kept (walls do not carry roof load). The 1 100 mm kitchen shelf is a worktop and is not raised. The bathroom curtain rail stays at 2 200 mm.

Per-wall notes (drawings vs model):

- House ring, upper closing, utility N/S/W: already reached cover−20 mm. The visible interior slot was mainly the 20 mm T&G inset from the inner skin (rIn). Closed to 2 mm. Matches the drawings on wall height; the inset close-up is per Tom, not the earlier 20 mm slip at the lining.
- Utility east: same roof slip; T&G now closes to the ply (2 mm). Rev h had specified a 10 mm shadow gap — discrepancy, closed per Tom.
- Inner curved wall: drawings stop at 2 375 AFF (closing plate not tied to the roof, CHECK). T&G along the wall is about 3 063–3 507, so a 688–1 132 mm gap was visible and matched the drawings. Per Tom an upper sandwich continues from 2 375 to the soffit (2 mm short of the boards). Drawing discrepancy reported.
- Partitions and closets: 2 200 was ASSUMED, not drawn full-height. T&G about 3 156–3 515, gap 956–1 315 mm. Now closed to the soffit. Drawing / earlier-assumption discrepancy reported.
- Shower tray (50 mm) is not a wall and is unchanged.

### CHECKs still open

- Window 1 sash vs S knee brace (~65 mm).
- High-window lining vs N knee brace (~50 mm).
- Utility door vs back door (218.9 mm as drawn).
- Closet vs window 1 (sketched closet stays by the bed / partition).
- Curtain line (partition end to pier 3).
- Ledge wall/face with Els.
- Insulation product and joist hangers.


## v1r — plan rev 2026-11-26j (every wall closes to the ceiling; uniform limewash)

Drawings: B-01–B-15 rev 2026-11-26j (authoritative), plus the rev j section of `drawings_optionB/answers_timber_rev_g.md`. Roof plan, overhangs and the south gutter are unchanged.

### Height and closure (follow rev j; differences vs v1q reported)

- T&G underside AFF = 3 504 + y·tan 7° (y north +, mm), level E–W. House centre 3 504 (v1q's inner-wall sample of 3 502 was at the house centre, 2 mm shy; the inner wall is not there).
- Curved inner wall upper sandwich to the sloped T&G: **3 507 at the centre post, 3 288 mid-arc, 3 063 at IW-ES** (clear over the head plate 1 132 / 913 / 688). At the centre post the wall closes to the **x = 0 beam soffit (~3 284)**, not the T&G. Six upper studs 100 × 50 at the plate nodes, a 100 × 50 closing plate in 7 sloped pieces on a 10 mm compressible strip, 1 batten 25 × 38 per bay per face. IW-ES full height 100 × 100 × about 2 933 (sole top 70 to the closing plate).
- P1–P3 full height: P1 2.17 m, T&G 3 506 level; P2 2.85 m, T&G 3 506 → 3 156 (mid 3 331; v1q sampled 3 258 at y ≈ −2.0 m); P3 1.62 m, T&G 3 515. 100 × 50 studs, skins ≤ 25 mm each face, no footing (CHECK Tom). Closets: sides to the T&G and a framed bulkhead from 2 100 to the T&G (C1 bed head, C2 by the shower; positions CHECK Els).
- Utility T&G tight to the skins (1 mm to avoid z-fighting). Rev h's 10 mm shadow gap is dropped; v1q had closed it to 2 mm.
- Ring wall under the x = ±5 beams: US 81.5 / 95.1 / 264.9 / 278.5° and UT-08/09/20/21 stop 20 mm under the beam soffit; 100 × 50 under-beam plate along the slope; 50 × 50 packers and skin up to the panels at the beam faces. No notching.
- Geyser: 2.4 m c/c everywhere. The stale 2.6 m in this file (copied from rev g's B-13) is corrected. Other "2.6" figures (brace elevations, HW sill 2 600, plate 2 650) are unrelated.
- All outside walls use the same lime render + limewash material and colour (house ring, utility N/S/W and E), so there is no visible change at the corners.

### CHECKs still open

- Window 1 sash vs S knee brace (~65 mm).
- High-window lining vs N knee brace (~50 mm).
- Utility door vs back door (218.9 mm as drawn).
- Closet position and the curtain line (Els).
- Ledge wall/face (Els).
- Partition skins have no footing (Tom).
- Insulation product and joist hangers.


## v1s — calmer walk and orbit controls

Walk look and move felt twitchy (instant yaw/pitch at 0.0025 rad/px mouse and 0.005 rad/px touch, instant start/stop). v1s lowers the defaults, adds frame-rate-independent damping, and puts a Look sensitivity slider in the top header (after the tool buttons; wraps under them on a phone).

- Mouse look baseline: 0.00115 rad per CSS pixel at 1× (was 0.0025).
- Touch look baseline: 0.00140 rad per CSS pixel at 1× (was 0.005). Scaling is CSS-pixel only (not multiplied by devicePixelRatio).
- Slider: 0.2×–2.0×, default 1.0× of the new baseline, persisted as `localStorage['roundhouse.lookSensitivity']`.
- Look damping time constant: 0.15 s (lerp yaw/pitch toward a target each frame). Pitch is clamped to ±80°.
- Move damping time constant: 0.14 s (acceleration / deceleration of walk velocity, including the on-screen joystick).
- Orbit: `enableDamping` stays on, `dampingFactor` 0.10 (was 0.08), `rotateSpeed` 0.50 (was 1.0).
- Touch look-drag: ignore the first pointermove after pointerdown, clamp per-event deltas (48 CSS px touch / 64 px mouse), handle pointercancel, capture the pointer.
- Teleports (`setMode`, `setWalkView`, `setPlayer`) snap look and zero walk velocity so screenshot helpers stay instant.


## v1t — south gutter lowered to the drip (ASSUMED)

The v1o gutter was genuinely too high, not a perspective effect. The 150 mm half-round, 3 mm/m fall, outlet positions and fascia-bracket spacing are unchanged. Structure (purlins, main-beam ends) stays flush at y = ±6 200 mm.

What was wrong (v1o–v1s):

- The roof covering was flush with the fascia. The top drip sat **6 mm short** of the gutter's back inner rim (underside **14 mm short**), so water would fall behind the trough, not into it.
- The hanging used the *top* of the 60 mm sandwich as the drip, with the crown rim only **22 mm** below that top — which put the rim **38 mm above** the underside of the covering. At the outlets the rim was still **23 mm above** the underside.
- Crown rim AFF 3 000 mm; underside of the flush covering 2 963 mm; top 3 022 mm.

What changed (all still ASSUMED):

- The weather covering (and its underside plane) now projects **50 mm** past the south fascia only. The north eave stays flush (high side, no gutter). Beams and eave purlins are unchanged.
- The gutter is lowered so the **crown** (highest) back rim sits **20 mm** below the underside drip of the extended covering (within the 10–25 mm band). Outlets are **15 mm** lower still (3 mm/m over 5 m), so **35 mm** below the underside.
- With the 50 mm projection, the top drip overhangs about **44 mm** into the trough (underside about **36 mm**), i.e. in the 40–50 mm range measured to the top drip from the back inner rim.
- Brackets and downpipe tops follow the new invert at high and low ends.
- There is no other gutter. The same south run already drains the utility east extension (outlet at the SE-ext post, x = +9.00, stop-end at x = +10.50). The north eave is the high side of the 7° roof; the east and west edges are rakes.

New crown rim ≈ 2 936 mm AFF; outlet rim ≈ 2 921 mm AFF. Underside drip at the new edge ≈ 2 956 mm; top drip ≈ 3 016 mm.


## v1u — Stand/Sit walk, couch view, 180 mm step to grade

The approved rev j2 roof and posts are unchanged (no Option C, no overhang or raise). A plan check of v1t against `src_rev2026-11-26j2` and `geometry.json` found no dimensional discrepancies in posts, walls, openings, roof edges or heights. The only intentional departure from a flush covering at the south fascia is the v1t 50 mm covering projection into the gutter (ASSUMED).

Walk mode:

- Stand/Sit toggle in the top header (visible in Walk mode, after Orbit/Walk): eye height **1.75 m** standing and **1.15 m** seated, above the local floor, eased with a 0.18 s time constant (v1s look/move damping kept).
- Local floor is FFL (0) inside the house and the utility, and **grade (−180 mm)** outside. Crossing an open garden door, back door or utility door eases the 180 mm step over the plinth band (about 0.3 m, 0.16 s time constant).
- **Couch view** (Views panel): seated on the living-room couch at (−1.42, 1.15, 1.60), looking south (yaw π) toward windows 24/25. **ASSUMED** — the couch actually faces west toward the garden, in the SW bay, and is not against the south curved wall. This is the closest sensible seated south view from that couch, used in this one model.


## v1v — joystick look (touch default) and inverted drag

Geometry is unchanged from v1u / rev j2.

Walk look:

- **Joystick look** (default on touch, available on mouse-drag too): on pointer down the touch point is the anchor. While held, the view turns continuously toward the finger's offset — left turns left, right turns right, up looks up, down looks down. A dead zone of **8 CSS px** sits around the anchor; the rate ramps linearly to a maximum at **90 CSS px**. At 1× the max yaw and pitch rates are **90°/s**. The Look sensitivity slider (0.2×–2.0×, persisted) scales both joystick look and drag look. v1s easing (LOOK_TAU 0.15 s) still damps yaw/pitch toward the moving target, so start and stop are smooth; releasing the finger stops the rate. Pitch stays clamped at ±80°.
- **Drag look** is still available via the **Look: Joystick / Drag** toggle in the header, next to the Look sensitivity slider (visible in Walk mode, wraps on a phone without clipping). The choice is persisted as `localStorage['roundhouse.lookMode']`. If none is stored, touch devices default to joystick and others to drag.
- Drag direction was inverted to match the joystick: **drag left turns the view left**, drag right turns right, drag up looks up, drag down looks down. Pointer-lock mouse (desktop click-to-lock) used the same inverted-yaw path as v1s; it is now **standard FPS** (mouse right looks right, mouse up looks up). Unlocked mouse drag matches the touch drag signs.
- The existing move joystick and look use separate pointer IDs, so one thumb can move while the other looks.


## v1w — look-direction signs, cache bust, visible version

Geometry is unchanged. Look rates and the Joystick / Drag toggle are as in v1v.

Tom reported that on his phone, finger left turned the view right (and up looked down) on both axes. That matches the pre-v1v drag signs (v1u: drag left turned right). His phone may still have been serving a cached v1u/v1v index, so v1w makes cache busting explicit and re-checks the signs against the camera's world forward vector, not only internal yaw.

Look signs (joystick and drag, also pointer-lock mouse as standard FPS):

- Finger or drag left: the view turns left. Facing north (yaw 0, looking −Z), the camera forward vector rotates toward −X (west).
- Right: turns right (forward toward +X).
- Up: looks up (forward +Y).
- Down: looks down (forward −Y).

Cache busting:

- `index.html` sends no-cache / no-store / must-revalidate meta tags.
- A `version.json` file holds the live version. An inline script fetches it with `cache: 'no-store'` and, if it does not match the page's baked-in version, reloads with `?v=<live>&_rh=<timestamp>`.
- Asset URLs keep `?v=1w`. Any service worker is unregistered on load.
- A clear terracotta **v1w** badge sits in the header next to the title so the running version is obvious on a phone.


## v1x — garden double doors open outward

The only double door is the **garden pair** (west wall, segment 20, W post as the south jamb, clear 1 910 mm, two leaves 56 % / 44 %). They were labelled "out" but the leaves actually swung inward (local −Z). Both leaves now swing 90° to the outside (local +Z).

Hinges stay on the jambs. Walk collision already lets you through the ring opening when the doors are open; leaf meshes are not colliders (same as before).

The back door (single leaf + south side light) and the utility door are not double doors and were left as they are.

ASSUMED: 90° hold-open; leaves are cut at FFL / the threshold, so they swing clear of the notched plinth (plinth in the door bay is 40 mm below FFL) and open over the 180 mm drop to grade (180 mm of air under the open leaf outside). No west gutter or downpipe. No plan swing-arc mesh is drawn.

## v1y (28 Nov 2026, Roundhouse Control for Tom). Supersedes "plan exactly as drawn / no +20 cm"

Every dimension below is **ASSUMED** until the Roundhouse plan update arrives. Their numbers will replace these.

- **Raise +200 mm (ASSUMED):** the roof, beams, purlins, posts, upper closing and T&G all go up 200 mm (ROOF_RAISE 0.200 → 0.400). Window and door heights are unchanged. The head plate soffit stays at 2 375. The wall above the openings is 200 mm taller.
- **Overhang (ASSUMED):** the reference is the **outside wall face** (R 5.125). S, W and N edges are at 5.125 + 0.750, giving y = ±5.875 and x = −5.875. The E edge is at 9.850: the outer face of the x = 9.00 ext posts (9.10) + 0.750. The roof cover laps 50 mm into the S gutter (this was already the case). The beams are trimmed 30 mm so their square-cut ends stay inside the edge.
- **End posts (ASSUMED):** the corner and ext posts move from y ±5.0 to y ±5.675, so the beam overhangs 200 mm past the post centreline. The eave purlin centreline is at ±5.800 (outer face flush with the roof edge, inner face 5.725). Braces give 50 mm bearing.
- **Braces (ASSUMED):** "normal" 45° knee braces. Each corner post (SW, NW, SE, NE, SE-ext, NE-ext) has 2 braces: one N–S (under the eave purlin) and one E–W (under the beam line). The ring posts keep their v1t braces.
- **Shed / utility, attached (ASSUMED):** the shed shares the house wall with no gap and sits over bays 6–8 (θ ≈ 58°–90°).
  - N wall centreline y −0.025. Its outer face is flush with the y = 0 E post face (+0.1), so the back door is unaffected.
  - S wall centreline y −2.590. E wall centreline x 9.000; the x = 9.00 E post is built into the E wall.
  - Interior is about 2.32 m N–S and 3.75–4.39 m E–W, against Tom's note of 2.15 × 3.3–3.7 (bigger because it is sized to the E windows and posts). Floor is at FFL.
  - Shed plate is at 2 850. The ceiling is N–S joists at 600 c/c with T&G.
- **Shed door (ASSUMED):** in the E wall, opening y −0.300 to −1.180 (880 wide, 800 clear). Door height 2 100, head 2 140, hinged north, opening outward to the east. A vent louvre sits above the door at about 2 450.
- **Kit in the shed (ASSUMED):** boiler and geyser on the E wall south of the door; battery at x 6.2 and inverter on the S wall.
- **Bathroom fan F1 (ASSUMED):** moved from bay 8 (which now faces into the shed) to bay 5, θ 52.2°, at 2 700.
- **Kitchen (ASSUMED):**
  - Peninsula 900 × 2 400 × 900 high, x 0.30–1.20, y +2.30 to +4.70. Only its N short end touches the straight N wall.
  - Gas hob on a 600 × 600 base unit against the straight N wall under window 15 (centre x ≈ −0.55); hob 600 × 520.
  - The 60-year-old woman in red stays at the hob.
- **Low vents (ASSUMED, 50 mm-ish louvres):**
  - VL1 bathroom, bay 3, θ 35.1°, at 500.
  - VL2 living, bay 16, θ 195.5°, at 500.
  - VL3 living, bay 9, θ 92.4°, at **250**. This is the panel under the back-door side light; there is no other living cob bay, so it is low.
  - VL4 next to the kitchen, bay 13, θ 159.8°, at 500.
- **High vents (ASSUMED):** VH1 θ 24°, VH2 θ 131° and VH3 θ 294°, all at 2 850 in the round wall above the head plate.
- **Outside taps (ASSUMED):** one on the shed S wall (x 7.2, 550 high) and one on the house wall at θ 157.5° near the kitchen (550 high).
- **Gutter (as v1t, re-levelled):** 150 half-round, 3 mm/m fall to outlets at the SW, SE and SE-ext posts (x −5, 5, 9), with 100 mm downpipes. Front at 5.96 catches the drip line (cover laps 36–44 mm into the gutter).

## v1z (28 Nov 2026): aligned to rev 2026-11-28k (Control's corrections). Rev k wins. Supersedes the v1y figures above where they differ

**From rev k (not assumed):**
- **Roof:** 15.5 × 11.5 m. Eaves y = ±5.750, west x = −5.750, east x = +9.750. The overhang is 750 from the in-wall post line (S/W/N) and 750 past the x = +9 posts on the east.
- **End posts:** corner and end-eave posts at y = ±5.550 (200 mm of beam left past the post). Eave purlin CL ±5.675, outer face ±5.750.
- **Braces:** corner and end-eave posts have 2 braces each, one along each wall line. The outward E–W braces are omitted.
- **Roof underside above FFL:** S wall 3.310, centre 3.924, N wall 4.538. This is the top of the purlins, the model's "cover" datum, so no change was needed from v1y. Openings stay at 400 / 2 300 and the head plate stays 2 375.
- **Shed:** joined to the east cob wall (bays 6–8). N wall at y = 0, S wall at y = −2.550 (about 200 mm clear of bathroom window 5), E wall on x = +9.000. Door faces east with an 800 clear opening. New posts at SW and SE only.
- **Kitchen:** hob box at the straight N wall beside the N post. The granite counter is 650 wide and runs south 2 400 from the wall (length ASSUMED, CHECK). Only the short end touches the wall.
- **Vents:**
  - LV-B bay 3, LV-K bay 16, LV-L1 and LV-L2 in bay 26, all low at about 500.
  - HV-S (bay 26), HV-W (bay 22) and HV-E (bay 13).
  - SV-E above the shed door.
- **Taps:** T1 on the shed east wall south of the door. T2 on the W garden plinth south of the garden doors (bay 21).

**Still ASSUMED (not in rev k):**
- Shed door: hinged on the N side, opening y −1.180 to −0.300 (880 wide, 800 clear), 2 100 high, head 2 140, opens outward east.
- SW shed post at (x 4.60, y −2.550), 200 × 200, just outside the ring face. SE shed post at (9.000, −2.550).
- Shed plate 2 850. The ceiling is N–S joists at 600 c/c under the T&G. The N wall stops under the y = 0 purlin.
- Shed kit positions: boiler and geyser on the E wall south of the door; battery at x 6.2 and inverter on the S wall.
- SV-E louvre 200 × 120 at about 2 450 above the door.
- Peninsula at x −0.770 to −0.120 (20 mm off the N post, post face x −0.100). The hob (600 × 520) sits on its north end, 330 from the wall. The woman in red stands west of it at (−1.20, 4.25), facing east.
- Vent positions inside each bay: LV-L1 θ 351.9°, LV-L2 θ 357.1°, HV-S θ 354.5° (bay 26); LV-B θ 35.1°; LV-K θ 195.5°; HV-W θ 294.2°; HV-E θ 161.2°.
- High vents at 2 850 AFF. Low vents at 500 AFF, not the 450 on the old B-06 note. Louvre Ø100 with a 250 sleeve.
- T1 at x 9.125, y 1.75 (z), 600 high. T2 at θ 276° on the wall face, 600 high (AFF, not above grade).
- F1 shower fan: moved to bay 5 (θ 52.2°) at 2 700. Rev k keeps it "high in bay 8", but bay 8 is now inside the shed (FLAG).
- The roof covering keeps its 50 mm drip lip past the south fascia (v1t) so it drips into the gutter. Everything else, including the N, W and E edges, stops at the roof edge.

**Removed from v1y:** the vent under the back-door side light (250 mm), the 900 × 2 400 peninsula at x 0.30–1.20, the 600 × 600 hob base, the kitchen tap, and the v1y overhang edges (±5.875 / 9.850).

## v1z1 (28 Nov 2026): sink box as on B-06. Everything else stays as v1z.

Control confirmed items 1, 2, 3, 5 and 6 of the v1z report (F1 in bay 5, low vents at 500, shed plate 2 850, T2 in bay 21 at 600 AFF, shed door 2 100 / head 2 140). Those stay as modelled.

**Sink box (ASSUMED — Els still has to give the kitchen block sizes):**
- Drawn as on B-06, east of the N post, along the straight N wall.
- Plan: x +0.430 to +0.920 (490 mm wide, about 0.5 m), 3.000 m into the room from the wall face (wall at y 4.70 / z −4.70, south end at y 1.70 / z −1.70).
- Counter 900 high, with a stainless sink bowl near the wall (bowl 360 × 400, 160 deep, centred on the top, 450 mm from the wall). Bowl size and position ASSUMED.

## v1z2 (28 Nov 2026): Tom’s kitchen correction. Sink box removed; freestanding cooker.

The B-06 sink box (x +0.43 to +0.92, 0.5 × 3 m) and its bowl are removed. There is one counter only.

**Peninsula (unchanged from v1z / rev k):** 650 × 2 400, short end on the straight N wall, x −0.770 to −0.120 (20 mm off the N post). Height 900. The top is plain granite — nothing is set into it (no hob, no sink).

**Freestanding gas cooker (ASSUMED):** a typical 600 × 600 × 900 unit, flush beside the peninsula’s wall end, against the N wall (x −1.370 to −0.770, z −4.70 to −4.10), under the west side of window 15. Four burners, oven door facing south into the room. The woman in red stands in front of it at (−1.07, −3.72), facing north.

**CHECK — cooker past the west end of the straight wall:** 600 mm (cooker) + 650 mm (peninsula) = 1 250 mm, but only 1 195 mm of straight wall remains west of the N post (wall ends at x −1.295). The cooker’s west 75 mm therefore goes past the wall end. At that corner the back sits about 21 mm into the curved ring (bay 16). Placement is ASSUMED; Els to confirm the kitchen sizes.

## v1z3 (28 Nov 2026): aligned to rev 2026-11-28k2. Kitchen stays as v1z2.

k2 figures used exactly:
- **Braces:** N-N legs 440; W-W and EX-E legs 520; all other legs stay 600. The N–S brace at the N post is 25 mm east of the post centreline (section x −25 to +75), giving 75 mm clear of the high-window east reveal. Flitch plates (Connections rev n: pair of 80×8×250 S235 HDG, 2 × M16 at each foot and the 26 screwed heads) are not modelled (optional; CHECK engineer).
- **SW shed post:** (4.701, −2.550), 400 mm east of the previous 4.600, clear of SP-06 / HP-06 / UT-06.
- **Shed door jambs:** 150 mm timber jamb in the 200 mm north pier (50 mm left to the E-ext south face). A matching 150 mm south jamb is shown so the 1 120 mm clear (SE-util to the south jamb) is visible. Opening stays RO 880 / 800 clear × 2 100.
- **UTP-N:** housed 30 mm into the E and E-ext posts and side-fixed to their south faces; it does not run over the post tops (those posts continue to the beam). The east plate is housed into E-ext the same way and still sits on SE-util.

## v1z4 (28 Nov 2026): aligned to rev 2026-11-28k4 (and k3). Kitchen and all other v1z3 items stay.

k4 / k3 figures used exactly:

- **SE / NE east eave braces (k4):** a 600 / 600 knee brace now runs east along the eave from each of the SE (5.000, −5.550) and NE (5.000, +5.550) posts. Long point at x = 5.700 (600 mm from the east face). The brace sits under the eave purlin with 50 mm bearing, flush with the outer post face. Galvanised ABR90-style angle at the head, as on the other end-eave braces. No new braces at SE-ext, SW, NW or NE-ext. Brace count 32 → 34. Flitch plates at the feet are still not modelled (optional; CHECK engineer).

- **Purlins (k3):** each of the nine lines is packed 5 750 west (x −5.750 to 0) + 5 000 middle (0 to 5.000) + 4 750 east (5.000 to 9.750), totalling 15 500. The east piece is 4 750, not 5 500.

- **Shed N closing (k3):** already correct in v1z3. The y = 0 purlin sits over the whole north shed wall, so the closing stops 20 mm under the purlin soffit (top 3 704 AFF, 854 over the 2 850 plate), closing up to the main roof. The south wall (y = −2 550) is not under a purlin and still runs to 20 mm under the covering. The east wall still stops under the x = +9 beam soffit.

- **Stray wall east of the NE mid-eave post:** there was no lime sandwich or closing along the N eave. A clip bug in the shed ceiling-insulation fill had swapped an inverted purlin-bay range and painted a 4.7 m rectangle of insulation under the roof from x 4.45–8.9, z −4.593 to 0.125 (y +4.593 to −0.125) — a long, flat, cream/tan plane beside the NE post, east of x = +5.000. That leftover is removed. The only wall remaining in that span is the shed’s N wall at y = 0: full sandwich to the 2 850 plate, plus the upper closing to the main roof. The house wall at x = +5.000 stays at about y = +1.124.

- **UTP-N / UTP-E (k3, not on Control’s short list):** UTP-N (3 860) is now in the wall plane (z = 0), housed 30 mm into the facing post faces only (E face of E ring, W face of E-ext) — no longer side-fixed to the south faces, which had put the plate out of the wall plane. UTP-E (2 580) is housed 30 mm into the S face of E-ext and runs to the south outer face of SE-util (z 0.070 to 2.650).

**Not modelled (k3 items, consistent with the earlier skip):** flitch plates; shed west-end cuts (USP-SW 155 mm / UTP-S 4 654 mm at wall face x = 4 446 at y = −2 550); IW-ES 3 188 mm (was 3 183 in k2); brace-head infill triangles at E-E / EX-W / EX-S.


## v1z5 (30 Nov 2026): aligned to rev 2026-11-30l. Live check against Timber v16, Connections rev v, Materials rev l1.

Tom confirmed the sizes and gave the go on rev l (30 Nov, 22:07 Lisbon). Frame, head plate and roof stay where they were in space; the clay floor is now level with the ground, so AFF numbers that belong to the frame rise 180 mm. Counters, the clay ledge and taps stay as heights above the walking floor.

**Building (exact figures from rev l / geometry_l / params_b):**
- 75 cm overhang all around, including the shed. Roof 15.5 × 11.5 m, end posts at y = ±5 550, roof edge ±5 750. East SE/NE braces stay. Brace count 34. CHECK: this k4 brace set is still the right stiffness for the confirmed overhang (engineer).
- Clay floor on a gravel bed, level with the ground. Weather sill at the outside doors, flush with that floor. No ramp and no 180 mm step. Plinth top 400 mm AFF. Inner plinth top 200 mm AFF (confirmed). Head line 2 555, windows 580–2 480, kitchen window 1 380–2 480 (sash stayed in space), high window 2 780–3 970, shed plate 3 030. Roof underside AFF: S 3 490 / C 4 104 / N 4 718. Centre post P6 is 180 mm longer (3 684); other sawn posts unchanged. CHECK: drainage at the weather sill.
- Shed N wall set back 150 mm (y = −150), 50 mm hook gap from the E-post south face. UTP-N (3 860) housed 30 mm into the south faces of the E and E-ext posts, 2 × Ø8 × 100. UTP-E 2 580 unchanged. Shed door stays 800 clear × 2 100.
- Shed slab 19.40 m², 100 mm thick on 120 mm gravel, poured with the house, level with the clay floor, plus a 150 cm N / 50 cm E strip past the back door. 20 Ø12 × 600 dowels at 400 mm c/c, no mesh. (Dowels not modelled.)
- Garden doors: RO 1 900 × 2 490 under HP-20 (the 2 490 includes the 65 mm packer). Two leaves 885, H 2 320 / 2 305, carpenter frame 55 / 15 / 55 / 30. Leaf 57 mm (CHECK fabricator) with Timber’s TH-20 rebate 60 × 15. Opens outward; south leaf at 90° reaches about 20 cm past the roof edge. HP-20 lintel is the existing 150 × 100 C24 head plate, 1 975 mm; four Ø8 lintel screws dropped.
- Back door: 1 280 × 2 440 inside measure, framed, no side light, hinged on the E post (south jamb), opens outward onto the shed wall.
- Atelier windows: bay 9 door, 10 cob, 11–13 windows, 14 cob.
- Inner wall: 12 × Ø80 poles (confirmed) at 600 mm c/c, one mesh layer and clay, own 400 × 400 footing, full height to the T&G with a 10 mm strip + tape. P1, IW-ES, upper studs and closing plates dropped. Walkway 1 136 mm stays. Wall 6.75 m (extension 2.77 m). CHECK: poles-to-T&G construction and the extended-wall footing. Clay ledge 150 thick, 1 200 AFF, living-room side only.
- Closets: 100 × 50 frames to the T&G (CHECK Els), including 4 return-end studs. Atelier 2 000 × 1 600; bedroom wardrobe 600 mm deep along the curve; coat closet 400 mm (Els, confirmed).
- L kitchen 3 500 × 600; hob return 1 200 (200 E / 400 W, confirmed) on the N wall under window 15; sink at the south end of the 3 500 leg. Counter 900. Woman ~60 in red at the hob. Drain at 2% under the counter to a N-wall sleeve above the plinth (confirmed).
- Wood stove: generic 600 mm cast-iron with a 150 mm flue through the roof at (x −400, y +750). No member is cut. CHECK: clearances and heat shield until a model is chosen (500 mm to the centre post with a shield, or 1 200 without); CHECK flashing.
- Plinth vents (Hannah 17×17 / hole 14.5×14): LV-A bay 10, LV-K bay 16, LV-B bay 3 plus a transfer grille, LV-U in the shed plinth, all at 130 AFF. High stacks stay (AFF +180). F1 stays high in bay 5 at 2 880 AFF. LV-L1/L2 are dropped. CHECK: the ~340 mm bay-16 cob piece is tight for the sleeve.
- T1 / T2 stay at 600 AFF.

**Kept from v1z4 / Control:** Stand/Sit, Couch view, joystick look and the Look toggle, outward garden doors, bed 1.40 × 2.00, woman ~40 in leopard print in the bathroom, living room with couch and table only.

**ASSUMED / questions:** leaf 57 mm and the TH-20 rebate (fabricator); closet frames (Els); stove model and clearances; weather-sill drainage; HP-20 deflection (engineer, tight at 88% of L/300); brace stiffness for the 750 mm overhang (engineer); poles-to-T&G construction; LV-K sleeve in the tight cob piece; timber grade C24 / 1.2 kN/m² for the light checks; snow and wind are not an EN 1991 design (engineer). Flitch plates are still not modelled.


## v1z6 (1 Dec 2026): flue on the stove, kitchen leg 2 500, Time sun study

Two walkthrough fixes Tom asked for at 00:33 Lisbon, plus a lighting fix after he opened v1z5 on his phone at that time and the scene was almost black. Rev l drawings and the plan in `/workspace/roundhouse/shared_roundhouse/` were checked; Drive was not touched. Timber `geometry_l.py` is unchanged (walkthrough-only corrections).

### Flue

**Cause of the float in v1z5:** the walkthrough drew a vertical Ø150 pipe only at the rev l roof-penetration point (x = −400, y = +750 mm), and did not connect it to the stove. That hole is 500 mm east and 500 mm north of the stove centre (x = −900, y = +250 mm), so the pipe stood beside the body.

**Stove body (from rev l):** generic 600 mm cast-iron stove at the north end of the round wall, next to the centre post. Box x −1 200 to −600, y −50 to +550, centre (−900, +250). Source: `geometry_l.stove()` (500 mm shielded gap from the post west face at x = −100), B-06 (red stove square west of the centre post, slightly north), and the plan (“north end of the round wall, next to the centre post”). Unchanged.

**Rev l / issued flue through the roof:** the plan, B-06 (red circle labelled “flue” north-east of the stove) and `geometry_l` all put the *roof hole* at drawing (x = −400, y = +750), “west of the x = 0 beam face and between the y = 0 and y = 1 500 purlins.” That point sits beside the stove, and a straight Ø150 pipe there also clips ceiling joist i=7 (x ≈ −305). v1z5 modelled only that vertical, which is why the flue floated.

**PROVISIONAL option B (active in v1z6, Tom’s choice):** the stove is moved 320 mm west (box x −1 520 to −920, y −50 to +550, centre −1 220, +250). A top outlet, flue straight up at drawing (x = −1 219, y = +250) — mid joist bay between the joists at x ≈ −1 523 and x ≈ −914. Drawing (x, y) with y = −world z, so the pipe is at world x = −1.219, z = −0.250. It goes through the ceiling at about 3 935–3 996 AFF (purlin / joist soffit at y = +250 is 3 935 AFF) and through the roof at about 4 135–4 196 AFF (cover at y = +250 is 4 135 AFF). A short collar sits on the top plate. The exact hole is provisional — Roundhouse is still confirming it. Switch back to option A (stove unshifted, rear east outlet at −609, +250) with the single constant `FLUE_OPTION` in `js/app.js`. The published hole at (−400, +750) is not used.

Stove clearances (option B):

- Round-wall inner face (r = 4 875): 3 259 mm, at the north-west corner (−1 520, +550).
- Inner clay wall, living-room face (100 mm out from the centreline): 492 mm, from the stove’s south-east corner (−920, −50).
- Kitchen long leg (new south end y = 2 200): 1 650 mm clear in y (stove north face y = +550). Hob return 3 550 mm in y.
- Centre post west face: 820 mm (was 500 mm before the shift, which was the shielded minimum). Heat-shield CHECK is easier at this distance; still CHECK until a model is chosen.

Flue clearances at (−1 219, +250), Ø150, 50 mm required to timber:

- Joist at x ≈ −1 523 (east face ≈ −1 498): 204 mm clear.
- Joist at x ≈ −914 (west face ≈ −939): 206 mm clear.
- x = 0 beam, west face x = −100: 1 044 mm clear.
- Purlin y = 0, north face y = +75: 100 mm clear.
- Purlin y = 1 500, south face y = 1 425: 1 100 mm clear.
- No beam, purlin or joist is cut. CHECK: flashing (unchanged).


### Closets

**Removed (v1z6):** the leftover `closetShower` block at drawing x 3.02–4.71, y 0.09–0.50. It is not in rev l and it stood in the back-door entry. The coordinates stay in `geometry.json` only as a record; the mesh is not built.

**Atelier closet and coat closet (provisional, positions unchanged):** left where rev l / `geometry_l` put them, because Roundhouse is still confirming exact coordinates. Each is one easy-to-move block in `js/app.js`:

- `ATELIER_CLOSET` — 2 000 × 1 600, drawing x 2 453–4 453, y 734–2 334, open to the kitchen / atelier (north), closed to the bedroom (south).
- `COAT_CLOSET` — 400 mm deep, drawing x 4 253–4 900, y 784–1 184, from the back door toward the bathroom door, to the T&G.

Do not invent a new layout until the coordinates arrive. The curved bedroom wardrobe (600 mm on the concave side of the inner wall) is unchanged.

### Kitchen

Long leg `kitchenL` shortened from 3 500 to 2 500 mm (Tom). North-wall end stays at y = 4 700 (z = −4.70); new south end at y = 2 200 (z = −2.20). Hob return 1 200 (x −1 350 to −150, y 4 100–4 700) and hob 200 E / 400 W (x −0.950 to −0.350) unchanged. Woman in red stays at the hob.

**Sink:** rev l shows a sink at the far (south) end of the long leg (Els, confirmed). v1z2 had removed the earlier B-06 sink *box*; v1z5 put a bowl back because rev l shows one. The bowl is kept and moved to the new south end (centre of the 600 mm leg, 250 mm in from y = 2 200). It was not added silently.

**Drain:** 2 % still works on the shorter run. From the new south end to the inner skin at x = −1 050: run about 2 561 mm, drop 51 mm, sleeve invert 489 mm AFF (trap outlet 540), still above the 400 mm plinth top. If the bowl sits 300 mm in: run 2 261 mm, drop 45 mm, sleeve 495 mm AFF. Rev l’s 3 561 / 71 / 469 figures were for the 3 500 mm leg and no longer apply.

### Lighting / Time button

**Cause of the dark phone scene:** lighting follows the solar altitude at the date and time in the Sun controls (Penamacor, 40.17° N, 7.17° W, Europe/Lisbon). When the sun is down, v1z5 dropped the sun to intensity 0.06 and the sky/ground lightness to 0.04 / 0.02 — almost black, with no interior lamps. HTML defaults were 25 Nov 2026, 14:00, but mobile browsers often initialise or overwrite `<input type="date">` and `<input type="time">` with the current clock. Tom opened the page at 00:33 WET on 1 Dec, when the sun at Penamacor is far below the horizon.

**Fix:** a Time button (header tool) for a sun study. Seasons: Summer (21 Jun 2026 solstice) and Winter (21 Dec 2026 solstice). Times of day: Morning 08:00, Midday (solar noon at the site), Afternoon 16:00, Night 22:00, all Europe/Lisbon. Starts on Midday Summer, not the clock. The panel date / time / slider still run a continuous study. The directional light and shadows follow a real sun position (azimuth from north, clockwise; −Z is north; garden doors face west). Sky colour matches the time. Night uses soft moonlight, a navy sky (not black), and warm interior lamps in the living room, kitchen, bedroom and shed. The Time menu sits at the top of the screen on a phone so it does not cover the bottom-left joystick.



## v1z7 (1 Dec 2026): closet coordinates from Roundhouse rev l LOCAL — proposal for Els to confirm

Control sent drawing-metre corners (x east, y north, y = −world z). They are modelled exactly as given and labelled as a proposal for Els. Drive was not touched. The kitchen 2 500 mm leg and the Time sun study stay as in v1z6. The stove is option B, nudged 1.25 mm to the stated final position.

**ATELIER_CLOSET** (replaces the old 2.0 × 1.6 atelier box and the 600 mm curved bedroom wardrobe): corners (1.682, 0.917), (0.141, 0.370), (0.620, −0.270), (1.713, 0.117). Open face toward the atelier, dir (−0.33, +0.94). The open face sits on the living/atelier face of the inner wall. The body goes through the wall into the bedroom.

The brief says 1 600 along the curve × 600 into the bedroom. The given corners are a trapezoid: atelier face 1 635 mm, back face 1 160 mm, sides ~800 mm from the atelier face, which is 200 mm of wall plus 600 mm from the bedroom face of the inner wall. The 1 600 / 600 figures are therefore the nominal sizes; the model uses the corners, not a forced rectangle. **Not silently resized.**

**Centre post clearance (conflict, not moved):** the brief asks for 400 mm clear of the centre post. The given corners are only **195 mm** from the post’s north-east corner (0.100, 0.100) to the closet (closest point about 0.256, 0.217). The west corner (0.141, 0.370) is 396 mm from the origin but 273 mm from that post corner. The closet was not shifted.

**Bed:** 1.40 × 2.00 unchanged. Closest approach to the new closet is **268 mm** (bed north-west corner to the closet back edge). Walking space is tight but clear.

**COAT_CLOSET** (bay 10, just inside the back door, to the left as seen from inside facing the door — i.e. north of the opening): corners (4.654, 1.450), (4.249, 2.390), (3.900, 2.194), (4.272, 1.331). Opens into the room, dir (−0.92, −0.40). Depth 400 mm; the two outer corners sit on the round-wall inner face (r = 4 875). The closed back-door leaf’s north end is about 217 mm from the closet’s south edge. The door opens outward into the shed and does not hit the closet.

**Bathroom door (new):** 1 000 mm wide, in a light E–W partition on y = 0, x 2.80–3.80, opening into the atelier. A light wall runs from the existing bathroom/bed partition (x ≈ 2.258) to the west jamb. **ASSUMED:** hinge on the east jamb (x = 3.80). Leaf 2 100 mm, 40 mm thick.

**Issue, not silently fixed:** the existing “shower / closet wall” partition remains at y = 0.091, x 3.015–4.636. It sits 91 mm south of the new door line and overlaps 785 mm of the opening in x. The two walls are nearly parallel. The door still swings north into the atelier (90° tip at y = 1.00, 331 mm south of the coat closet).


**Inner wall at the open face:** the living-face clay skins, wall core, clay ledge and T&G strip are gapped along the given open-face segment so the opening is readable from the atelier. The 200 mm stone plinth is left in place across the opening. Coordinates are unchanged. A thin jamb sliver can appear at each end of the cut.

**Stove / flue:** centre and flue at drawing (−1.21875, +0.250), footprint x −1.51875 to −0.91875, y −0.050 to +0.550. A 1.25 mm east nudge from v1z6 option B. Still mid joist bay; no member is cut.


**Time button on the phone (Tom, 01:09, Chrome on Android, Walk mode):** picking Summer/Winter or Morning/Midday/Afternoon/Night did not change the light. Cause: `applySun()` re-read the `<input type="date">` / `<input type="time">` fields after the preset wrote them, and Chrome on Android overwrites those fields with the phone clock (here 1 Dec 2026, 01:09) and fires `change`, so the sun snapped back to “now”. Fix: the Time preset is the source of truth; scripted writes are re-asserted and clock `change` events are ignored unless the user is editing the date/time/slider.



## v1z8 (1 Dec 2026): corrected closet, bathroom and sink coordinates — proposal for Els to confirm

Roundhouse sent corrected drawing-metre corners (x east, y north, y = −world z) for the five v1z7 issues. They are modelled as given and still labelled as a proposal for Els. Drive was not touched. The kitchen 2 500 mm leg, stove option B and the Time sun study stay as in v1z7.

**ATELIER_CLOSET** (true 1 600 × 600 rectangle): corners (2.023, 0.708), (0.464, 0.348), (0.599, −0.237), (2.158, 0.124). Open face dir (−0.225, +0.974). The open face sits on the bedroom face of the inner wall (CL − 100 mm); the body is 600 mm into the bedroom. The 200 mm inner wall is gapped along that face so the closet opens toward the atelier; poles 1–3 stay in the wall. Coat closet unchanged.

The given sides measure 1 600.0 mm (open), 1 600.3 mm (back), 600.4 mm (post) and 599.4 mm (atelier). Used as given.

**Centre post clearance:** the post-side edge is **410 mm** from the post’s north-east corner (faces at x = 0.100 and y = 0.100), matching the stated 410 mm. Closet not moved.

**Bathroom:** the v1z7 door and light partition on y = 0, x 2.80–3.80, are dropped. The door sits in the existing P3 line at y = 0.091, opening (2.258, 0.091) to (3.258, 0.091), 1 000 mm leaf, hinge east at (3.258, 0.091), swinging north; the open leaf reaches (3.258, 1.091). New P3 stub (2.258, 0.015)–(2.258, 0.091); remaining P3 (3.258, 0.091)–(4.636, 0.091). P2 unchanged. Shower and the bay-3 curtain unchanged. Walls are centrelines with a 100 mm frame.

**Clear width:** centreline-to-centreline opening is 1 000 mm; the 100 mm frames extend 50 mm into each side, so the gap between frame faces is **900 mm**. The 1 000 mm leaf is modelled as specified (hinge at the east centreline). Not silently widened.

**C2 closet:** (3.258, 0.091), (4.712, 0.091), (4.712, 0.500), (3.258, 0.500). Open face **ASSUMED** north into the atelier (not stated). Its west side shares the door’s east jamb centreline (x = 3.258). The open leaf therefore lies against C2’s west face for the first 409 mm of the 1 000 mm swing and extends 591 mm past it into the room. Reported, not moved.

**Open leaf tip:** reaches (3.258, 1.083), 8 mm short of the stated (3.258, 1.091), because the leaf is inset 8 mm from the hinge centreline. Not silently lengthened.

**Bed walking space:** closest approach **285 mm** (bed north edge to the closet back). Clear.

**Sink:** bowl centre at (−1.050, 2.500), 300 mm in from the south end of the 2 500 mm leg (was 250 mm / y = 2.450 in v1z7).



## v1z9 (1 Dec 2026): flicker / shimmer fix — no design change

Tom and Els reported that v1z8 flickered and shimmered, worse than before, especially when walking. Cause: new v1z8 geometry stacked coplanar meshes. The C2 closet fill and its south timber wall were built on the P3 centreline (y = 0.091, a 100 mm frame plus 25 mm skins), and C2’s west wall sat in the same plane as the bathroom door’s east jamb and the open leaf (x = 3.258). Walking past that junction made the overlapping faces z-fight. Closet volume fills also ran into their own 40 mm perimeter walls. A lesser join: the new P3 stub met P2 at the same end-cap.

Fix (positions and sizes unchanged): do not rebuild C2’s south wall on top of P3; inset the C2 fill 80 mm from P3; shift C2’s west wall 2 mm into the closet; inset all closet fills 25 mm from their timber edges; start the P3 stub 2 mm north of P2; put a 1 mm gap under closet fills and the floor. Shadow `normalBias` 0.025 and a slightly milder bias; camera near plane 0.12 m (was 0.08). Time presets, controls and interior items are unchanged. Closets and the bathroom door stay a proposal for Els to confirm.

The 8 mm short leaf tip, the 900 mm clear between 100 mm frames, and C2’s assumed north opening were not changed (they need a design decision).



## Rev m clash check (1 Dec 2026, local, not published)

Built on v1z9 in a local copy only. Closets, wardrobe and the bathroom door remain a proposal for Els to confirm. The live site stays at v1z9 until Control asks for a v1z10 publish.

**Kitchen (corrected 2026-12-01m):** L with the long leg 2 500 × 600 along x −1.300 to −0.700, y 2.200 to 4.700. Gas hob x −0.700 to −0.100, y 4.100 to 4.700, under window 15, aligned with the W face of the N post. Sink bowl (−1.000, 2.500). Drain sleeve invert 489 AFF at x = −1.000 on the N wall (sleeve diameter Ø110 ASSUMED). Counter 900 mm (confirmed). North face of the worktop is inset 2 mm from the y = 4.700 cob wall (v1z9 no-coplanar rule). The woman in red stays at the cooker.

**Stove:** oval 500 × 400 × 1 000 H at (−0.684, −0.500). The issued footprint corners are drawn as a 20 mm hearth; they measure ~519 × 416 mm (reported, not resized). Orientation is the issued quad (ASSUMED, not a different axis). Flue Ø150 straight up at (−0.609, −0.537).

**Atelier closet:** corners as issued, body in the atelier, P0/P1 on the living face of the inner wall. Open face ASSUMED: the long back P2–P3 (2 085 mm) into the room. The wall-side edge is omitted and the fill is inset (v1z9 rule). The inner wall is continuous (no bedroom-face opening). The 1 600 × 600 bedroom closet is removed.

**Wardrobe:** (4.712, 0.500) (2.500, 0.500) (2.500, 0.100) (4.712, 0.100), to the ceiling. Open face ASSUMED north into the room. South edge omitted (P3); fill inset 80 mm.

**Bathroom door:** diagonal from (2.500, 0.500) to (1.486, 0.902), hinged at (1.486, 0.902), 90° into the atelier, open tip (1.888, 1.916). Leaf 1 091 mm from the issued ends (not silently cut to 1 000).

**P3:** the old door cut is closed. The wall is taken along y = 0.100 under the wardrobe (9 mm north of the old 0.091 centreline, ASSUMED so the wardrobe south line and P3 coincide). No second opening from the new door into the bathroom (south of P3) was given, so none was invented.

**Removed:** bay 10 coat cupboard; overnight 1 600 × 600 bedroom closet.

**Vents:** low inlet bay 26 at (−0.476, −4.977) and stove air Ø100 at (−0.389, −4.985), both 130 AFF.

**Shed frames:** 150 × 50 mounting frames. South wall: 6 uprights × 3.030 and 4 horizontals × 2.550. East wall by the door: 4 × 3.030 and 4 × 1.400. Upright positions were not given — even spacing is ASSUMED; the east door opening is kept clear.

**Round wall:** existing geometry already matches the issued 6.754 m run and endpoints; 12 poles unchanged.



## v1z10 (1 Dec 2026): rev m clash fixes

Published after Roundhouse’s 09:58 clash fixes. Closets, wardrobe and the bathroom door remain a proposal for Els to confirm. Kitchen is the corrected 2026-12-01m L (unchanged from the 09:27 layout).

**Stove:** exact 500 × 400 oval, 1 000 high, centre (−1.295, −1.227), issued corners used as the hearth. Flue Ø150 mid-bay between joists i=5 and i=6, straight up at (−1.21875, −1.249).

**Bathroom door (ASSUMED reading):** the issued jambs were (2.308, 0.100) and (3.224, 0.500), with a note that both should lie on P3 at y = 0.100. Treating (3.224, 0.500) as a typo for (3.224, 0.100) gives a 916 mm leaf on P3 and an open tip 400 mm off the issued (2.708, −0.817). The issued open tip and the 1 000 mm length both match a diagonal leaf from the W jamb (2.308, 0.100) on P3 to the wardrobe NW (3.224, 0.500), hinged west, opening 90° clockwise into the bathroom. That is the reading modelled. The east end is therefore not on P3.

**P2 / P3:** P2 is (2.258, 0.100)–(2.258, −2.833). P3 remaining is (3.224, 0.100)–(4.636, 0.100).

**Wardrobe:** (4.569, 0.500) (3.224, 0.500) (3.224, 0.100) (4.569, 0.100), 400 mm deep, open face north. South edge omitted (P3).

**Atelier closet:** unchanged. The old atelier-swinging diagonal bathroom door is removed.

**Vents:** CA-S (−0.760, −4.942) and LV-L (−0.413, −4.983), 130 AFF.

**Shed frames:** 150 × 50. South-wall uprights at 75 / 555 / 1035 / 1515 / 1995 / 2475 mm along a 2 550 mm run at the east end of the south interior (stations from the west end of that run, ASSUMED). East-wall uprights at 75 / 491.7 / 908.3 / 1325 mm from the south wall line going north, in the south pier (ASSUMED); the east door is kept clear.

**Drain:** sink waste Ø50, wall sleeve Ø110, invert 489 AFF at x = −1.000 on the N wall.

**Living-room couch (ASSUMED):** the couch and coffee table are set dressing, not from the drawings. They were shifted 1.023 m south (world z 1.60 → 2.623) so they do not sit on the relocated stove, with a 300 mm gap to the stove’s south face. The garden-door path stays north of the couch.

## v1z11 (1 Dec 2026, morning): flicker fix and shed slab 19.40 m² (local, then folded into published v1z11)

**Bathroom door:** Roundhouse has confirmed the diagonal is correct (Els wants it angled at the wardrobe end). Closets and wardrobe remain a proposal for Els to confirm.

**Shed slab:** modelled area is now the issued **19.40 m²** (100 mm thick) from `geometry_report_B_rev2026-12-01m.txt` / the rev m bill of materials: shed trapezoid 10.44 (house wall CL at the south wall, x = 4.300, to the x = 5.000 post line at the north wall, east to x = 9.000) + east 50 cm strip 1.20 + link at the door 0.71 (y = −0.150 to 0, x = 4.80 to 9.50) + 150 cm north strip 7.05. The north edge is 1 mm past 1.50 m so the 0.71 rounding lands on 19.40 exactly. 20 Ø12×600 dowels are not modelled. Level with the clay floor.

**Flicker:** the v1z10 check was scanline aliasing on the T&G board lines and shimmer in the wall grain (8 FAIL / 12 WARN), plus a steep night lamp-falloff gradient that crawled under a 0.2° yaw. Fixed without changing design sizes: mipmaps, `LinearMipmapLinearFilter`, anisotropy capped at 8, softer T&G grooves, lod fade of grain at a glancing angle or a large UV footprint, slightly higher shadow `normalBias`, and night lighting that stays even (ambient / hemi / fill, lamps off) so rooms are never black without the lamp-pool crawl.


## v1z11 (1 Dec 2026): rev n (Els 10:47 sketch) folded in with the flicker and slab fixes

Coordinates from Roundhouse 12:23, metres, house-centre origin, +x E, +y N. Kitchen and stove are unchanged from rev m.

**Round wall:** same arc, centre (1.789, −1.830), R 2.649, 200 mm thick. Living end CL (−0.193, −3.588) unchanged. Atelier / curtain end CL (1.706, 0.818), living-face end (1.703, 0.918), bedroom-face end (1.709, 0.718). Issued length 6.000 m, full height. 11 poles Ø80 at the issued stations (600 mm c/c). The wall no longer reaches (2.453, 0.734).

**Atelier closet:** removed.

**P2:** (2.258, 0.015) to (2.258, −2.833). Built 2 mm south of the issued north end.

**Curtain:** fabric from the living-face end (1.703, 0.918) to P2 north (2.258, 0.015), bowed through (2.065, 0.519). Issued clear 891 mm. Modelled as a soft, slightly translucent ribbon (opacity 0.62, 8 mm thick) on the circle through those three points, inset 2 mm at each end so it is not coplanar with the wall or P2. Rail just under the T&G; cloth almost to the floor.

**Closet C1:** named as behind the curtain, but no corners were issued. Not modelled. The stale `closetBed` trace in `geometry.json` was not used.

**Bathroom door:** hinge / W jamb (2.308, 0.015), E jamb (3.182, 0.500), 1 000 mm between CLs, 900 mm clear leaf, hinged west, opens 90° south into the bathroom. Issued open tip (2.792, −0.859) is the 1 000 mm CL swing; a computed 90° CW tip is 1 mm off at (2.793, −0.859). Jambs are 50 mm, 2 mm off P2 and the wardrobe.

**P3:** remaining plate starts 2 mm east of x = 3.182, still ends at 4.636, y = 0.100, under the wardrobe (south edge omitted).

**Wardrobe:** 400 × 1 386 mm, open face north, corners (3.182, 0.100) (4.569, 0.100) (4.569, 0.500) (3.182, 0.500). E end is more than 100 mm clear of the back-door jamb (measured, see the clash report).

**Joints:** 1–2 mm offsets at the curtain, P2 north, door jambs and the wardrobe / P3 start. No coplanar faces.

**Window sills (flicker):** the garden-window sill-tape band stops 2 mm below the frame; a 20 mm interior sill board sits 1 mm below the frame soffit, 80 mm proud inward.

**Living-room couch (ASSUMED):** still the v1z10 1.023 m south shift; re-checked against the shortened wall and the new curtain.


## v1z12 (1 Dec 2026): closet C1, 891 opening, anti-aliasing pass

**Curtain clear opening (Roundhouse 12:56):** 1 060 mm is the curtain line (living-face end to P2 north). 891 mm is the clear opening from the round wall’s bedroom-face end cap (1.709, 0.718) to P2 north. Measured: 892 mm to the P2 north centreline, 848 mm to P2’s west skin (x = 2.183). Both ≥ 800 mm.

**Closet C1:** issued corners NE (2.258, 0.015) NW (0.742, 0.015) SW (0.742, −0.470) SE (2.258, −0.470), 1 516 × 485 mm, open face north toward the curtain, framed to 2 100 AFF with a bulkhead closed up to the ceiling (same as the earlier B-06 closets). The issued east side is the P2 centreline; the east end is trimmed to P2’s west skin (x = 2.183, 100 mm frame + 25 mm skins) and then 2 mm off so the faces are not coplanar. North and south edges are also 2 mm in (the curtain/P2 line and the bed head). Open face and 2 100 AFF height are CHECK Els.

**Anti-aliasing:** EffectComposer path (three.js r170): 4× MSAA half-float render target, OutputPass (ACES + sRGB), then FXAA on the LDR image. The canvas `antialias` flag stays on as the `?aa=off` fallback. Pixel-ratio cap is 2 for phones. No design sizes were changed.

**Edge softening (no design-size change):** 3 mm bevels on the 50 × 200 ceiling joists and the 100 × 100 knee braces (RoundedBoxGeometry). Lod fade now also flattens glancing surfaces that have no map, and starts earlier on the clay floor, timber, stone, T&G and sill tape. Timber roughness 0.68 → 0.88 (less sharp specular on joist and jamb edges). Sill tape 0x3a342c → 0x8a8070 with polygonOffset, so the band under the garden windows is closer in contrast to the cob. No TAA (zero-move must stay 0.000).

**Flicker (official 99-pair, 13:33:42–13:52:48 WET):** 4 FAIL, 2 WARN, 93 PASS, zero-move 0.000 on all three viewports. Stove orbit FAILs are now PASS (1.029 / 1.359). Residuals that stay over 2.306 are geometric parallax of silhouettes, which MSAA/FXAA and a 3 mm bevel do not remove: phone walk roof midday 3.048 / night 2.519 (inner-wall and brace edges against the T&G), desktop orbit bathroom midday 2.625 / night 2.509. Kitchen orbit WARNs 1.801 / 1.902. A silhouette-rim mix was tried and reverted (it widened the roof scores). Phone render cost is ~12–16 ms with or without the composer path (well above a 30 fps budget).


## v1z13 (1 Dec 2026): plinth / grey-surface flicker and phone smoothness

No change to the curved wall extent or to closet C1 geometry (Control confirmed rev n / Els's layout).

**Cause (plinth and other grey surfaces):** the 400 mm stone plinth sat on the ground plane (both at y = 0) and was built as many abutting ring segments with coplanar radial end caps, so those faces z-fought. Sole and wall skins sat on the plinth top. The same ground-plane meeting showed up on the shed slab, the kitchen widened plinth, the inner-wall ribbon, utility strips and post footings. The stone / earth / ground canvases were also fairly noisy and highly repeated, which crawled in motion on grey.

**Fix (2 mm offsets only; no design sizes):** plinth lifted 2 mm off the ground; ground top dropped 2 mm; abutting plinth bays merged and drawn without internal end caps; sole and wall skins start 2 mm above the plinth top; the same 2 mm treatment on the shed slab (top still level with the clay floor), kitchen rim, inner-wall ribbon (2 mm joints too), utility strips and footings. Below-grade door plinth bands were taken off the visible grade plane. Stone, earth and ground use a larger, lower-contrast, lower-repeat texture, higher roughness, and polygonOffset. Mipmaps and anisotropy were already on.

**Motion smoothness (phones, e.g. Samsung SM-A165F):** there was no adaptive downscale. Smooth used a 4× MSAA half-float EffectComposer target at a pixel-ratio cap of 2, which is heavy on a Mali-G68 and makes live motion look rough even when stills look fine. Quality Fast / Smooth is in the toolbar (and `?quality=fast|smooth`, remembered in localStorage). Fast is the default on coarse-pointer / narrow screens: canvas 4× MSAA only, pixel-ratio cap 1.25, no composer. Smooth keeps the composer path, with 2× MSAA on phones and 4× on desktop, and a 1.5 phone / 2 desktop pixel-ratio cap. If Smooth is running un-pinned and mean render time stays above 33 ms, it drops to Fast once. Temporal AA was not added (earlier framebuffer-copy attempts produced black frames, and still zero-move must stay 0.000).


## v1z14 (1 Dec 2026): Smooth is the default on phones

No geometry change. Quality Smooth is now the default on coarse-pointer / narrow screens as well as desktop. Phone Smooth is the middle setting: 2× MSAA + FXAA at a pixel-ratio cap of 1.25 (v1z13 used 1.5 on phone Smooth). Fast stays in the toolbar as a lighter fallback (canvas MSAA only, same 1.25 cap, no composer). Un-pinned Smooth still drops to Fast once if mean render time stays above 33 ms; that auto-drop does not write localStorage. A stored `rh-quality` choice is respected when it was an explicit user tap (`rh-quality-explicit`, or a v1z13 stored Smooth). A flagless stored `fast` is cleared, because that was the automatic v1z13 phone default and should not override Smooth; the user can tap Fast again.

## v1z15 (1 Dec 2026, evening): fit-and-finish (door reveals and tight frames)

No design-size change. Rev n dimensions are kept (garden leaves 885 / 2 320 / 2 305, RO 1 900 × 2 490, carpenter frame 55 / 55 / 30, 65 mm packer; back door 1 280 × 2 440, hinged on the E post).

**Garden doors:** the two 885 mm leaves were hung from the post-to-post edges of the bay (~1 915 mm between post faces). Together with an 8 mm inset on each leaf that left a 161 mm meeting gap. They are now hung inside the issued 1 900 mm RO, on the 30 mm sill, and meet on the centreline with a 3 mm reveal. 55 mm carpenter jambs, 55 mm head tight above the taller (south) leaf, 65 mm packer, and a closer 1 mm shy of the 2 555 head line fill the opening. Wall-thick timber packers close the leftover to the posts (2 mm shy of the jambs so the shared plane does not z-fight). South leaf 2 320 / north leaf 2 305 were previously swapped; they are now on the correct jambs.

**Back door, bath door, shed door:** the default leaf inset is 3 mm (was 8 mm) so the latch edge is a 2–3 mm reveal, not a visible slot. The back-door 1 280 leaf stays hinged on the south (E-post) jamb; the head sits 3 mm above the leaf with a closer to the head line; a north packer closes any leftover to the post.

**Not in this pass:** closet C1’s cobInner fill and P2 are unchanged (identification only; see the v1z14 bedroom-entry note). No doors were invented for C1 (Q5b still open).
**Flicker (desktop walk, midday summer, 0.2° yaw; official scorer, 22:53–22:57 WET):** all PASS, all zero-move 0.000. Motion: kitchen 0.278, living 0.388, garden doors 0.261, atelier 0.898, bathroom 0.344, bedroom 0.400, bath door 0.428.

## v1z16 (1 Dec 2026, late evening): C1 curtain, hollow closet, indoor plinth flicker

No design-size change. Closet C1 carcass, P2 west skin, and the issued 1 060 / 891 curtain line stay as in rev n.

**Els's curtain (gordijn voor de kast):** the existing bowed fabric curtain from the round wall’s living-face end to P2 north is now operable. Tap or click it (same picker as the doors, `pickDoor`) to slide it open and closed. It gathers toward P2 to about 30 % of the rail. Labelled "Els's curtain". No second curtain was added on the carcass face — this is the issued curtain in front of C1.

**C1 hollow (finish stand-in):** the cobInner volume fill is removed so C1 reads as an open timber closet, not a solid clay mass. The timber carcass (sides, back, bulkhead at 2 100 AFF, corner studs) is unchanged. Three 22 mm timber shelves at 450 / 950 / 1 450 AFF are labelled ASSUMED shelves. Wardrobe fill is unchanged.

**P2 west skin:** stays in place, still built with `partitionToSoffit` (100 mm frame + 25 mm cobInner skins), the same finish as P3 and the other partitions. It no longer reads as a pair of clay slabs once C1 is hollowed.

**Indoor plinth flicker (bathroom and bedroom):** the house plinth’s inner face now starts 8 mm above the indoor floor (the exterior ring is still 2 mm above grade). The earth floor is inset 6 mm from the plinth inner face. The inner-wall stone ribbon starts at 8 mm AFF. Partition DPCs sit 2 mm under the floor. Stone / earth polygonOffset is stronger (3 / 2). Indoors, the camera near plane is 45 mm (120 mm outdoors) so the floor/plinth at your feet is not clipped.
**Flicker (phone 390×844, Smooth, midday summer, 0.2° yaw, official scorer, 23:04–23:10 WET):** bathroom plinth (east outer band, from inside) 3.841 FAIL → 0.521 PASS. Bedroom inner-wall plinth 0.247 PASS → 0.246 PASS.

## v1z17 (2 Dec 2026, early morning): shed-door frame slit, P2/P3 issued faces

No design-size change. Issued door, curtain, C1 and partition centreline coordinates stay as in rev n.

**Shed door frame:** the 25 mm north pier of the east installation wall was never built (`installEastWall` skipped lengths under 40 mm), leaving a daylight slit between the 70 mm north jamb and the adjacent wall. The pier is now built, both piers stop 2 mm shy of the jamb faces, and timber linings close the opening returns (3 mm off the leaf so the issued 3 mm reveal is unchanged; 2 mm shy of the wall faces; 2 mm overlap with each jamb). No visible light at the frame.

**Bath-door head:** the 70 mm head now overlaps each jamb by 2 mm so the previous flush joint cannot read as a hairline.

**P2 / P3 skins:** `partitionToSoffit` was offsetting the 25 mm cobInner skins along the wall tangent, so they sat on the centreline (P2 west face 2.2455). The offset now uses the true wall normal. Finished faces are 75 mm off the centreline (100 mm frame + 25 mm skin per face, B-14): P2 west 2.183, P2 east 2.333; P3 south y = 0.025, P3 north y = 0.175. C1’s east end (2.181) meets P2 west with the 2 mm no-coplanar joint.

**Clash trims (finish only):** P2’s east skin is notched 2 mm south of the west bath jamb (issued hinge stays). The wardrobe fill’s south inset is 77 mm so it sits 2 mm off P3’s new north face (y = 0.175). Els’s curtain rail stops at x = 2.181 (2 mm off the new west face) so the cloth is not buried in the skin; the issued 1 060 / 891 line is unchanged. C1 is unchanged.

## v1z18 (2 Dec 2026, early morning): kitchen cob wall was on the south

No design-size change. The issued 1 100 mm kitchen cob wall (rev-g item 2, front_r 4.70 m north, 20 mm compressible strip at the N post) and its 1.949 m widened plinth stay as issued.

**What Tom photographed (Walk, Fast, from about (−2.20, −0.35) looking SSE):** two beige uprights in front of south windows 24/25, next to the living-room couch. The lower panel (cobInner, 1 100 AFF, x −1.295 to −0.120, inner face z = +4.700) was that kitchen wall, plus its east twin, landed on the south because `ExtrudeGeometry` + `rotateX(-π/2)` maps shape Y to −world Z, and the shape was drawn in world-Z. The tall panel behind it is the issued inner cob of the south round wall (east of the S post, plinth to 2 555 AFF) and is not removed.

**Fix:** the kitchen wall and widened plinth shapes now use −world Z as shape Y, so they sit on the north 4.70 m chord where issued. The south living-room view no longer has the 1 100 mm wall in front of the window. Couch, coffee table, and the south ring cob are unchanged.

## v1z19 (2 Dec 2026, morning): walk collision and kitchen worktop north edge

No design-size change. Layout is still v1z12 rev n plus C1.

**Walk collision:** the walker is a 0.27 m radius circle (was 0.22 m). It is resolved in 2D against the house ring (and window reveals — window bays are not openings), posts, the kitchen cob wall, partition segments P2/P3 (75 mm finished half-width, not AABBs inflated past the wall ends), closet carcasses, counters, the stove, the inner cob arc, and furniture AABBs (couch, table, bed) that stay cheap and leave the garden-door and curtain paths clear. Figures are not colliders. Motion slides along surfaces: the blocked normal is dropped from residual velocity, and a few iterations stop sticking and tunnelling. The old ring mid-plane test could pop a large backward step through a window to the outside; the walker now stays on the indoor face unless it is in an open door opening.

**Doors and curtain:** garden, back and shed doors remain passable only when open (jambs stay solid). The bath door now has a closed-leaf segment collider (none before). Els’s curtain is fabric — the 891 mm opening is passable open or closed. Step back, strafe and turn use the phone move joystick and WASD / arrow keys as before; collision no longer eats those moves.

**Camera:** first person, no spring-arm. The 0.27 m radius plus the indoor 45 mm near plane (unchanged, for plinth flicker) keeps the eye out of walls.

**Kitchen worktop (held finish):** the white top’s +20 mm oversize put its north edge at z = −4.708, 8 mm inside the cob face at z = −4.700. The top now stops at z = −4.698 (2 mm short of the cob); the south 10 mm overhang is kept. The carcass already sat 2 mm short.

## v1z20 (2 Dec 2026, late evening): rev 2026-12-02o1 layout

Layout is issued rev o1 (geometry report + timber_3d_centrelines). Back door, windows and posts are unchanged. 2 mm no-coplanar offsets, polygonOffset and the Quality modes stay as in v1z19. This is not the precise data-driven timber rebuild.

**Kitchen.** Long leg 3 100 × 600 mm. Corners (−1.300, 4.700), (−0.100, 4.700), (−0.100, 4.100), (−0.700, 4.100), (−0.700, 1.600), (−1.300, 1.600). Hob still under window 15, tight to the west face of the N post. Sink bowl (−1.000, 1.900). Drain issued from the bowl: waste Ø50, sleeve Ø110, run 2 871 mm, drop 57.4 mm, invert 482.6 AFF (83 mm above the 400 mm plinth). The north cob kitchen wall is one 2.59 m chord at r = 4.70; the 20 mm movement strip at the N post stays but is not a break in the wall. Worktop north edge still 2 mm short of the cob face (v1z19).

**C1 and bed.** C1 1600 × 485, corners (2.183, 0.015) / (0.583, 0.015) / (0.583, −0.470) / (2.183, −0.470), open north (Q5b settled). Built 2 mm off P2 west, the curtain line and the bed head. Rounder bedroom-side (SW) corner r = 120 mm. Open shelves to 2 100, closed above to the ceiling. Els’s 30 / 110 / 160 / 200 cm marks are drawn as ASSUMED shelf heights and do not change the carcass. Bed 1600 × 2000, head against C1, aligned with the 1 600 closet wall, 2 mm off C1 south and P2 west.

**P2 / P3 / garderobe / doorway.** P2 straight run unchanged (x = 2.258, y = 0.015 to −2.833). South end has a short rounded fillet (radius = the 75 mm finished half-thickness, so the doorway is not narrowed; form ASSUMED) toward segment 3. Bedroom–bathroom doorway head at 2 500 AFF (DH-2500, from P2 south to the inner ring at segment 3 mid); closed above to the T&G. Width as now, ASSUMED (1 710 mm at y = −2.833 from P2 to the ring; 1 278 mm along the header). P3 remaining is 1 084 mm, (3.182, 0.100) to (4.266, 0.100), meeting the west frame face of the new return. New P3 return, 100 mm frame, CL x = 4.316, y = 0.100–0.600. Open garderobe ~500 × 500, back at x = 4.366, east edge on r = 4.875, front at y = 0.600 (804 mm aisle to the back-door north jamb at y = 1.404). Atelier face open to back-door height 2 440, closed above to the ceiling; bath side stops at 2 100 with a usable top and a rounded west end (r = 120 mm ASSUMED). The 400 × 1 387 wardrobe is withdrawn. Garderobe shelves are ASSUMED (Els stock).

**Shed slab.** Straight west edge through the ring withdrawn. West edge follows the plinth outer, r = 5.200. Area 18.08 m² (body 9.67 + east 50 cm 1.20 + link 0.65 + 150 cm north 6.56). 12 Ø12 × 600 dowels along the 4 187 mm arc are issued (CHECK engineer) and are not modelled.

**Walk collision.** Obstacles updated for the longer counter, C1, shortened P3, the return, the garderobe carcass (the 804 mm aisle stays clear), and the kitchen cob. The doorway head is at 2.50 m and has no walk collider. The curtain opening stays passable.

**Still open:** Q1 curtain gap; Q2 Justus model; Q3 bath-door swing; Q5 atelier closet (still withdrawn); Q7, Q8, Q9. CHECK: 25 mm clay/lime per face on P2 (Tom); slab dowels (engineer).

## v1z21d-preview (rev 2026-12-03o2d, FINAL FREEZE; carries o2a/o2b) — PREVIEW ONLY, not the main walkthrough

Inputs: timber_3d_centrelines_B_rev2026-12-03o2b (csv/json/README), geometry report / closure check / delta o2a→o2b, drawings B01–B15 o2b.

Modelled from the files:
- P3 (bath north wall) CL y −0.400, x 3.326 → ring (1 532).
- Closet west wall = o2b one set: lead 112.8 + chords 293.2 / 304.3 / 335.9 through the PWC stud nodes (3.1822,0.5) (3.2950,0.5) (3.4061,0.2286) (3.4144,−0.0759) (3.3262,−0.4). Round node fills on the convex face at the kinks.
- Back-door closet 350 deep (frame), 4 doors opening north, bulkhead 2 100 AFF to the T&G over the front.
- Bed-head wall y −0.470 from the curved wall to P2; C1 + vestibule = bed-head closet behind the 891 curtain.
- Shower tray 848 × 954 at x 3.663–4.511, y −0.450..−1.404 (o2b D: flush on the P3 frame face; tile/skin lap the flange).
- South walkway open; DH-2500 kept; kitchen L as issued (long leg east of the N post).
- N-post 20 mm strip hidden behind the finish; back-door plinth notch closed with a stone threshold band; VIEW_CAMS kitchen label fixed.

ASSUMED:
- 25 mm finish per face on P3, closet west wall and bed-head wall (as P2, CHECK Tom). Closet finished depth 325, finished front 1 388, leaves ≈346 (issued ≈354 on frame).
- Closet hat shelf 1 750 and rail 1 650 (Els stock).
- Bed-head closet interior: open shelving (sides, divider, shelves 300/1 100/1 600/2 000).
- Bath-door head: closed above 2 100 to the T&G, 150 mm.
- Bed-head wall scribed round the x = 0 main beam and the centre-post south knee brace (CHECK Timber/Tom).
- Wedge east of the shower tray not modelled (CHECK fabricator).

Not changed (timber): posts and beams already match the o2b file (0 mm in plan); purlins sit 18 mm high (the 18 mm seat notch is not modelled); knee braces follow the older rule (foot at post CL, head at the soffit above the post), 68–192 mm off the file's COMPUTED axes. PW3 studs and SMF shed horizontals are not modelled piece by piece.

o2d (vs o2b, no member moved in the 3D file): PWC-S1A stud at the kink (3.295, 0.500) sits inside the wall/node fill (frame not shown piece by piece); CURT-AB block is inside the clay end cap (hidden); CURT-HB curtain head board now modelled, underside 2 100 AFF, with the track under it (curtain was hung near the ceiling before). ASSUMED: bowed board (150 × 50 sawn to the B-06 arc) rather than the recommended straight 1 050 track on the chord. Closet bulkhead studs/ties (CLD-*) are hidden behind the bulkhead skin.
Ground polygon offset raised (factor/units 1 → 4) so the earth floor never loses to the ground at grazing angles (pre-existing in v1z20: desktop back-door view flickered 3.6).

### o2d stud / PHS / UBP notes (v1z21d-preview)
- Upper studs (US) are now placed at the 52 o2d `US-th` angles (the old 6.875° spacing was replaced by the file's ~6.79°). 50 of 52 drawn; **US-th183.4 and US-th190.2 fall inside the HW (high window) rough opening and are not drawn** — SUPERSEDED in v1z21e: they are the cripples HW-C1 / HW-C2 above the HW header (see below).
- PHS (10 under-purlin studs at 27.2/332.8, 54.3/305.7, 108.7/251.3, 129.1/230.9, 156.2/203.8) coincide with US-th positions; **deduped by position: each is drawn exactly once** (verified per angle).
- US-th101.9 / 258.1 sit beside the rev-j 59×59 beam-face packers (101.5 / 258.5); where a stud's 150 mm footprint reaches the ±5 m beams it now stops 20 mm under the beam soffit (no interpenetration).
- UBP-08/09/20/21 (100×50 under-beam plates, "7 Upper closing", under the x=±5 beams) are not in the 3D centrelines. (SUPERSEDED in v1z21e: the four cut-list pieces are now modelled, no ASSUMED label.) The v1z21d model had derived 0.906 m under-beam plates symmetric about the E/W posts. Cut-list lengths 896.6 / 585.4 / 377.3 / 599.8 mm: UBP-08 matches, 09/20/21 are shorter than modelled. Exact placement needs the segment t-ranges / B-xx detail as 3D centrelines.


### v1z21e-preview (rev 2026-12-03o2d geometry, CEO review fixes; root untouched)
1. **High window** (N upper closing, west of the N post): opening from the N-post west face to the HW-T face, RO 1 000 (arc/chord 1 000 from the post face), sill 2 780, head 3 970 (as issued). Members added from the o2d file: **HW-T** 150×50 at 193.2°, head plate to US-stud top (1 976.7); **HW-S** sill 150×100 (1 000); **HW-H** header 150×50 flat (1 000); **HW-C1** 611.8 @183.4° and **HW-C2** 603.2 @190.2° standing on the header. US-16/17/18 (163.0 / 169.8 / 176.6°) stay full studs. The old 50 mm trimmer is removed.
   - The file gives only lengths/sections for HW members (its z_a = 2.78 is a placeholder), so vertical positions are DERIVED: cripple base = header top = **4 035** (cripple length 611.8 / 603.2 from the file's US-stud top rule, cover − 70 mm; this is 50 mm below the model's own US top rule of cover − 20). Header 3 985–4 035 sits 15 mm over the 3 970 head. **ASSUMED:** header flat (50 mm vertical), sill top 2 mm over the RO bottom (file: "on the head plate"; invisible if lower).
   - **DISAGREEMENT (27 mm):** HW-T CL 193.2° puts its inner face at 192.914°, 27 mm past the 1 000 RO edge (192.605°). RO and header are kept at 1 000 as issued; a 27 mm **ASSUMED** packer closes the gap between the RO and HW-T. CHECK Timber (is HW-T CL meant 25 mm further east, or the RO 1 027?).
2. **C-S brace** now on the file axis (0, −0.1, 2.928) → (0, −0.7, 3.528): axis z 3 298 at the bed-head wall (y −0.470), underside 3 152 (north face) / 3 302 (south face); B-X0 soffit at the wall 3 606. It was modelled 100 mm too high (axis from the post CL). The bed-head wall is **no longer scribed round the brace**: the brace passes through the wall as the file has it (clash kept visible; design issue handled elsewhere). The wall is still stopped under the B-X0 soffit.
3. **Knee braces**: all 34 on the file's work-point axes (post-face foot → head 50 under the soffit, 600 leg, 0.849 m axis); 100×100 at the file shop length (0.909 / 1.029 / 1.181 …) centred on the axis, so the long point buries in the post / beam. Measured axis-mid offset to the file: 0 mm on all 34 (was 68–192 mm). The four braces the file does not list (SW-W, NW-W, SE-ext-E, NE-ext-E) were already removed. The N-ring N-S brace is now at x = 0 as filed (the old 25 mm east shift is gone).
4. **Purlins**: seat notch modelled as filed: axis 82 mm above the beam top (all lines, ±5 / 0 beams), i.e. 18 mm lower than v1z21d; the beam top fills the notch. The roof panel, T&G and joists stay at their issued levels (an 18 mm void above the purlin top is hidden inside the roof build-up). ASSUMED: no separate notch geometry (beam fills it).
5. **UBP-08/09/20/21** replaced by the cut-list pieces, 100×50, top 20 mm under the sloping beam soffit, along the ring chord: UBP-08 896.6 (x = +5, y −0.106 … −0.995), UBP-09 585.4 (+0.106 … +0.687), UBP-20 377.3 (x = −5, −0.107 … −0.482), UBP-21 599.8 (+0.106 … +0.701). No ASSUMED label. Piece length is the cut length (the y range is 7 mm shorter on UBP-08, so it is centred on the range). The rev-j 50×50 packers and skin strips at the beam faces (y ±0.995) are unchanged.

## v1z21e-preview — Tom's phone walk (3 Dec, Fast quality) gap fixes

Found by Tom's 5 screenshots plus an automated ring-wall ray sweep (`leakSweep` test hook, 4×4 origin grid, horizontal and 18°/35° rays, 0.4° steps, glazing and open sashes excluded). Sweep result before the fixes: 188 leaks / 100 clusters; after: 80 / 32 (see below).

1. **Floor-corner gap beside the doors (a1245c94, e0151fbc).** The plinth was left out under the four ring posts that frame the back door and the garden doors (θ ≈ 90.5 / 271–273°), so the 0.22 m steel post base floated over a hole to the ground. Fixed: plinth ranges now include the post vertices and a 200 × 200 stone pad sits under each ring-post base. The steel base plate itself (black in Fast mode) is real hardware and stays.
2. **Closet curtain not reaching the wall (59b412fc).** The v1z17 trim stopped the cloth at x = P2 west face (2.181), but the issued A–C–B line only reaches P2 at its north end (B = 2.258, 0.015); the trim left a ≈ 0.27 m gap on the P2 side. The cloth now runs the full A–C–B line and ends 2 mm off P2's north end face. Cloth segments overlap by 0.4 % (hairline seams between segments closed) and the cloth top reaches the rail head board. Check: 0 of 418 sample points along the rail show a gap (curtgap.py).
3. **Black T on the bedroom window sill (b5350242).** The Rev h window-1 "90° restrictor" stay, drawn as two loose galvanised boxes (420 mm bar + 160 mm arm) at θ ≈ 1°. It is no longer drawn. ASSUMED: the stay is hardware, not structure; re-add as a sill-mounted stay on request.
4. **Upper wall above the ceiling edge (83601d57).** No open slit found in the ring wall from 0 to 3.0 m. Remaining sweep hits are (a) the high-window opening itself (θ 182–192°, glazing, by design), (b) a 3 mm door-leaf meeting reveal in the garden pair (θ ≈ 247.6°, REVEAL 0.003, by design), and (c) 1–2 isolated oblique rays at θ 262–280°, y ≈ 4.0, that pass between stud tops (file: 50 mm below the cover rule) and the roof cover underside. (c) is the issued stud height, not changed.
5. No walkway header added (pending Tom).

## v1z21f-preview — CEO polish (4 Dec)

1. **Interior skin hairlines.** Pale vertical lines on the inner cob (visible looking up the curved wall in Fast) were faceting from flat per-quad normals on `ringBand`, plus possible micro-gaps at the 8° upper-closing joints. Fix: cylindrical smooth normals on the inner and outer skin faces; an opaque untextured backing (`cobBack`) 2 mm behind the inner face (rIn+0.002…0.008) with a 0.12° (~10 mm) angular overlap. No new coplanar faces (2 mm radial offset; backing uses polygonOffset).
2. **Wall-head sky leaks (θ 262–280° and the rest of the ring).** Under the x=±5 beams the structural sandwich stopped 20 mm under the beam soffit, so oblique views showed sky beside and above the beam. Elsewhere the issued 20 mm roof slip could also flash sky. Fix: ASSUMED visual-only cob/clay wall-head infill up to 2 mm under the cover, around the beams (skins beside the beam, full sandwich from the beam top) and a thin cap of the 20 mm slip all around the ring. The high-window opening is left open. This is not a change to the issued slip joint or the roof build-up. Faces are radially offset 2 mm from the structural skins.
3. **Ground compass rose.** Hidden in Walk (and Stand/Sit); still shown in Orbit. The on-screen heading rose is unchanged.
4. Restrictor stay left out. No walkway header.

## v1z21g-preview — south walkway header, bed-head framing, closet bi-folds (aligned to o2e)

Tom asked for a closed wall “from the height of a door till under the ceiling” at the opening from the living room to the bath and sleeping room. The three items below follow `timber_3d_centrelines_B_rev2026-12-04o2e` (files win).

- **Opening:** the south walkway, between the inner wall’s living end (IW-P-11 / IW-ES, CL −0.193, −3.588) and the south ring (bay 26 cob, just west of the S post). Confirmed in Walk, Stand, Fast, looking ESE from the living room (this is not DH-2500, which already has a 2 500 head and is closed above to the T&G).
- **Walkway header (WH-2500), aligned to o2e.** Open only below: **1 242.2 × 2 450 clear**, no door and no walk collider. Closed above with header WH-2500 (100 × 50 × 1 192.2, centre 2 500 AFF, **soffit 2 450**), wall-end block WH-AB, ring-end block WH-RB, five infill studs WH-S01..S05 (285.5 c/c), and closing plate WH-CP sloped 7° with the T&G on a 10 mm strip. Clay/lath on both faces from the soffit to the T&G, 2 mm short of the ring, no gaps to the roof. Finished 150 mm (100 mm frame + 25 mm skins); west `cob` (living), east `cobInner`. Same soffit height as the bath DH-2500.
- **Black square** on the right-hand wall in Tom’s photos: HV-S, the issued 120 × 120 high vent in bay 26 (θ 354.53°, 2 880 AFF, metal grille). Not a stray; left in place.

### o2e alignment (rev2026-12-04o2e centrelines)

1. **Bed-head wall, full height, framed around the C-S brace (KB-DN).** PWB-S02 at **x −125**, trimmer **PWB-T01 at x +125**, both 100 × 50 × 3 716.2 from z 0.050. Noggins **PWB-N1** (z 3 055–3 105) and **PWB-N2** (z 3 490–3 540), 100 × 50 × 200, between the inner faces (x ±100). The brace passes through a clay-sealed 385 × 200 window with **50 mm free each side** (no clash; nothing is fixed to the brace). Clay/lath fills the window with a 2 mm clearance hole around the brace. Beam-facing stud faces are inset 2 mm so they do not share a plane with B-X0 (file CLs unchanged). PWB-CP crossing B-X0 is an open item, not changed.
2. **Back-door closet: 4 leaves of 354.4 on a track**, parked as **2 bi-fold pairs folding west**, clear of the back door. Pivots at x 3.4575 and 4.1662 over the 1 417.5 clear (x 3.4575–4.875). Head track into CLD-HR. Leaf thickness 30 mm so the folded stack is the o2e assumed 60 mm projection. East stack 342 mm clear of the 1 280 back-door opening line. Bulkhead still 2 100. Tap-to-open is a bi-fold (jamb leaf 90°, inner leaf −180° relative).

## v1z21h-preview — window-head slit and bed-head beam junction (CEO, 4 Dec)

Fixes on the o2e-aligned 1z21g preview. Live root unchanged.

1. **Ring window heads.** The cob/skin sandwich above every ring window (big, small, and kitchen) started at WIN_HEAD 2.480, level with the top of the chorded frame head, while the mullions ran to HEAD_SOF 2.555. That left a slit between the curved cob soffit and the window heads, with the thin inner edge of each mullion poking into it. The 50 mm cob sits at rIn–rFrameIn (4.875–4.925) while the 70 mm frame is a chord at R ± 0.035, so a flush joint leaves a radial cavity, and the mullion's inner face (closer than the frame) reads as a spike above the head. Fix: a **stepped ship-lap**. Inner and outer skins drop **40 mm below the head line** (in front of the mullion), so a horizontal ray at 2.45 cannot slip under the soffit. The lower head stays 70 mm deep and stops **10 mm under WIN_HEAD** (and K_HEAD); the top 10 mm is rabbeted 12 mm in from each face; a cob/lime lip starts 2 mm above that lower head and overlaps the rabbet **10 mm in plan** (2 mm shy of the rabbet face). Mullions and window-adjacent jambs still run to **HEAD_SOF** so they fill the angular slot between inset cob bays (trimming them under the frame head left a sky slot at 2.45–2.55 that the leak sweep saw). The dropped cob soffit and ship-lap lip sit in front of the inner face, so the member does not read as a spike in the old slit. A pocket closer fills the residual cavity beside the lower head, under the lip (2 mm shy of the frame). No through-slot and no new coplanar faces.
2. **Bed-head wall at B-X0.** `partitionToSoffit` split the skins at beamHalf 0.102, which read as a vertical hairline through the clay, and a short stud face was visible under the beam soffit at that joint. Skins are now a **single notched pair** (both faces): full height to the T&G beside the beam, ending 2 mm off the B-X0 faces and 2 mm under the soffit in the middle. The 50 mm clay-sealed brace window is unchanged. **PWB-CP is cut at the B-X0 faces**, 267.1 + 2 107.6 (file lengths; ends stop 2 mm off the beam). **ASSUMED pending Tom** (the o2e open item).
