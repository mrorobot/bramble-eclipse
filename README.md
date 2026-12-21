# Bramble — The Seven Stages of Life

**[Play Eclipse](https://mrorobot.github.io/bramble-eclipse/)** · [Start in the Underground Library](https://mrorobot.github.io/bramble-eclipse/#library) · [Download offline builds](https://github.com/mrorobot/bramble-eclipse/releases/latest)

A solar eclipse hangs over the university. You’re Z, a 17-year-old student with three hearts, three bombs and one golden bullet. Descend through nine rooms, outwit three people who have very different ideas about education, and sit the exam that stands between you and the graduation door.

[![Z throws a bomb across the Underground Library, with the eclipse above and the locked gate below](docs/screenshots/01-The-throw.png)](https://mrorobot.github.io/bramble-eclipse/#library)

**Stage One is playable from beginning to end.** The Underground Library is the first room with the new artwork and traversal design. The other six stages are outside this prototype.

## How to play

Follow the gold doors down and the violet doors back. Hold jump for higher ledges. Look for three Margin Notes and a hidden room. Losing your third heart restarts the run. You can finish even after spending every bomb and the bullet.

| Action | Keyboard | Touch in landscape |
| --- | --- | --- |
| Move | A / D or ← / → | Horizontal arrows |
| Jump | Space | Large up arrow on the right |
| Climb | W / S or ↑ / ↓, release horizontal movement | Small vertical arrows on the left |
| Throw a bomb | B | Bomb |
| Throw high or place at feet | ↑ + B or ↓ + B | Hold small up or down while tapping bomb |
| Fire once | F | Golden cartridge |
| Interact | E | Use near an object |
| Answer an exam question | 1, 2, 3 or click | Tap your choice |
| Pause and revisit notes | Esc | Pause |
| Reset machinery in rooms III–VIII | R | Pause → Reset puzzle |

Bombs have a 2.5-second fuse. Room resets preserve spent resources, damage, notes and elapsed time. There are no checkpoints. Pause lets you switch between the full stage and the library demo, which starts a fresh run.

## Around the university

| The Rooftop | The Registrar’s Office |
| --- | --- |
| ![Jump above the rooftop spikes](docs/screenshots/rooftop.png) | ![Z above the Registrar’s patrol](docs/screenshots/registrar.png) |

[See all nine rooms and the library sequence](docs/GALLERY.md) · [Compare the first prototype](docs/prototype/README.md)

## Play offline or work on the game

For a single file, download [Eclipse.html](https://github.com/mrorobot/bramble-eclipse/releases/latest/download/Eclipse.html) or [Library.html](https://github.com/mrorobot/bramble-eclipse/releases/latest/download/Library.html) and open it in a desktop browser. On phones the play links above are more reliable than an attachment viewer.

To edit the game, clone the repository or [download the source](https://github.com/mrorobot/bramble-eclipse/archive/refs/heads/main.zip), extract it and open `index.html`. Keep `src/` and `assets/` alongside it. The game uses Canvas and Web Audio. It requires no package installation, backend or account.

With Node.js installed, run these commands from the repository root.

```sh
node tests/check.cjs
node bundle.cjs Eclipse.html
node bundle.cjs Library.html library
```

## Review and contribute

Found a bug or a way to improve a puzzle? [Open an issue](https://github.com/mrorobot/bramble-eclipse/issues/new/choose) or [fork the project](https://github.com/mrorobot/bramble-eclipse/fork) and submit a pull request. The [contribution guide](CONTRIBUTING.md) explains how to test changes and share a replay.

- [Development status and source map](STATUS.md)
- [Playtest report, known limitations and spoilers](TESTING.md)
- [Release history](CHANGELOG.md)

Graduation records a local completion flag for full runs when browser storage is available. The reward screen is a preview. No account or redemption service is connected.
