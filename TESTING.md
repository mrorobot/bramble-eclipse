# Verification · Eclipse VI
## Playable build

- Full-stage keyboard replays in headless Chrome passed on the standalone HTML. The tests drove keyboard events with controlled frame timing. Both spent all bombs and the bullet before leaving the rooftop, used the upper library route, answered the examination and reached graduation. Both retained three hearts. Simulated times were 62.32 s and 61.34 s. The two practical solutions used the bell and the crate respectively. Local completion was recorded in the test profile. These are scripted times, not human completion estimates.
- Real-time Chrome also verified a standard throw, the moving weight and the gate opening with two bombs left and all three hearts. A controlled browser replay followed this path to the exit prompt. A separate input-only simulation walked through to the courtyard. All six PNGs are browser captures.
- Touch emulation at 844 × 390 accepted simultaneous Up and Bomb. Pause and room reset restored the restraint without refunding the bomb.
- Run `node tests/check.cjs` to reproduce both end-to-end simulation runs, the main library route, note recovery, and the isolated tests below. The simulation drives gameplay inputs, with direct menu selections. Some hazard checks use isolated start positions.

## Systems and corrections

- Tested variable jump height, coyote time, buffering, reversal, landings, lifts on ladders, the three bomb modes, rebound, chain explosions, barrel and wood destruction, the concealed envelope and its return jump. Checked pause on reading, the rooftop secret, golden switch, rope, enemy behaviour, detention, health and complete stage restart.
- Tested the pendulum, collapsing planks, rising teeth, stone warning and impact, shutter timing, plate response and ball trajectory. Probed exposed landing points along library ledges. The low clearance above the breakable wall was probed with a bomb-sized height.
- Corrected an initially unavoidable pendulum swing, adjusted landing clearance at the ball platform, separated the launcher from the ladder and checked both examination solutions with the taller body. An exploratory mixed-input run over 209,250 simulation steps found no player overlap with fixed solids outside ladder traversal. This does not exhaust all possible inputs.
- Compared browser captures against the supplied reference. The library uses a new distant illustration with separate foreground geometry, hazards, character, moving light and HUD. The rig has simplified facial detail and cloth movement. The golden ball uses constrained track physics and free fall into a bounded receiver.

## Limits

The 60 FPS target remains unverified. In this Windows headless Chrome session, desktop averaged about 17 FPS during a cold-start sample. After warming up, desktop and touch emulation each averaged about 30 FPS over 4.5 seconds. A separate empty render-loop sample also reached about 30 FPS. Physical phones, full touch-only completion, Safari, Firefox and independent human playtesting remain unverified. R or Pause → Reset puzzle restores the room if a route collapses. It does not replenish supplies. Only the library has the new visual treatment.

## Public build

Both keyboard replays passed on [GitHub Pages](https://mrorobot.github.io/bramble-eclipse/) with zero bombs, zero ammunition, three hearts and the golden key at graduation. The public build also sets the completion flag in the isolated test profile. The [gallery](docs/GALLERY.md) includes one view from each room and six detailed library captures. See [Contributing](CONTRIBUTING.md) to repeat the Chrome replay.

Earlier timings and captures are kept in the [prototype archive](docs/prototype/README.md).
