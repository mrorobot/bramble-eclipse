# Eclipse · Library milestone

The public build covers the first stage and one hidden room. [Play the stage](https://mrorobot.github.io/bramble-eclipse/) or [start in the library](https://mrorobot.github.io/bramble-eclipse/#library). The simulation runs at 120 fixed steps per second in a 1152 × 648 world. The canvas adapts to viewport density. Only the local flag bramble.eclipse.complete is written at full graduation. File storage is browser- and origin-specific. There is no progress migration or account system.

| File | Scope |
| --- | --- |
| src/world.js, rooms.js, actors.js | Shared movement, collision, death and traversal. Campus encounters and actor behaviour |
| src/clockwork.js | Library geometry, climbing, rotating weight on a fixed track, swinging mace, timed spikes, collapsing boards, falling masonry, bombs and chained explosions |
| src/devices.js | Arrow and bullet tests, switches, plates, props, notes and reset |
| src/exam.js | Observation seals, three logic questions, feedback and practical phase transition |
| src/gallery.js, assets/gallery.png | Original generated distant library painting, independent layered masonry, lamps, books, working mechanisms and hazards |
| src/hero.js | Z's articulated limbs, jacket, pose controls and scarf ribbons |
| src/view.js, sprites.js, landscape.js | HUD, cached art, previous rooms, antagonists and shared objects |
| src/main.js, style.css | Input including simultaneous touch, Web Audio cues, menus, exam controls and reward |
| tests/ | Input-driven route tests and isolated system checks |

Only the library has received the complete architectural and platforming overhaul. Z and bombs are shared across the campus. The examination retains its old architecture with a new sequence, logic quiz, clock gate and timed teeth. Antinous, Bruno and the Registrar retain their previous patrol and encounter designs. The other seven rooms and the hidden school still use the earlier scenery.

Future work should prioritize on-device profiling, touch ergonomics around ladders, art for the remaining rooms and fresh-player difficulty checks. No other stages, external services or reward redemption were added.
