# Eclipse playtest report

**Result** — Both solutions reached graduation with three hearts, no deaths, zero bombs and no bullet remaining. The tests spent every consumable on the rooftop before leaving it.

| Test | Result |
| --- | --- |
| Chrome keyboard replay | Passed on the standalone HTML. Playwright sent keyboard events with controlled frame timing. The runs used the actual controls, note menu, golden key, door and reward screen. Local completion was recorded. |
| Two examination routes | Passed in Chrome and the fixed-step simulation. In one run the crate was cleared and the arrow cut the bell rope. In the other the crate reached the plate with the bell still tied. Simulated times were 53.72 s and 52.68 s. |
| Real-time desktop | Cleared the first gap, placed a bomb, revealed the hidden stair, paused and restarted. Holding Right through repeated spike falls caused death and a full restart. |
| Touch and resizing | Chrome emulation at 844 × 390 accepted two simultaneous touch points and cleared the first gap. Inspected touch HUD and pause. Canvas fit checks passed at 640 × 360, 390 × 844, 915 × 412 and 1440 × 900. |
| Movement and systems | Node checks passed for variable jump, buffering, coyote time, reversal, landings, bomb fuse, cracked blocks, bullet switch and rope, enemy lure, charge, detention, arrow damage, crate shielding, puzzle reset, all note locations and secret return. |
| Adversarial input | 216,000 mixed-input simulation ticks across ten rooms produced no non-finite positions, out-of-bounds player positions or player intersections with fixed solids. |

**Corrections and retests** — Adjusted bell and shelf clearance for the crate route, separated the arrow trigger from the firing lane, added preparation time for Bruno, moved the mobile Use button off the exit and cached static HUD drawing. Both final routes and the touch jump passed after the changes.

**Limits** — The browser tests used automated headless Chrome on Windows. The first of three short rooftop frame samples averaged about 45 FPS and the next two about 60 FPS. Sustained performance across devices remains unverified. No physical phone, Safari, Firefox, independent first-time player or full touch-only run was tested. The art follows the written descriptions because reference images were unavailable. Some mobile file viewers disable scripts, and file-based storage can vary by browser.

Run `node tests/check.cjs` from the extracted project to repeat the two deterministic routes and targeted simulation checks. The browser and mixed-input checks were separate development tests.
