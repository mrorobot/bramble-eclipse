# Contributing to Bramble

Play [Eclipse](https://mrorobot.github.io/bramble-eclipse/) or [the library demo](https://mrorobot.github.io/bramble-eclipse/#library). Feedback is welcome even without a code change.

## Report a problem

[Open an issue](https://github.com/mrorobot/bramble-eclipse/issues/new/choose). Include the room, browser, device, controls, resources left, steps to reproduce and what you expected. Screenshots or short recordings help. Hide personal information and mark puzzle spoilers.

## Propose a change

1. Fork the repository, clone your fork and create a branch for one change.
2. Open `index.html` locally. For the library, use Pause → Library demo. Changes belong in the editable files in [the source map](STATUS.md).
3. Run `node tests/check.cjs` from the root with a current Node.js installation. The route tests are deterministic. For timing changes, explain what affected the route and include a replacement input sequence if needed.
4. Play through the changed area. For layout or input changes, check keyboard and touch in landscape. Verify the puzzle is recoverable with no consumables and that resetting it does not restore spent inventory.
5. Push your branch and open a pull request against `mrorobot/bramble-eclipse:main`. Explain the player-visible impact, tests and remaining gaps. Include before-and-after captures for art or layout.

Only use assets you are allowed to contribute. Keep personal reference photos, credentials and generated standalone HTML files out of commits. Merged changes on `main` are published automatically to GitHub Pages. Release downloads are separate snapshots.

## Optional Chrome replay

The simulation suite has no dependencies. The optional browser replay needs Google Chrome and Playwright Core. From a disposable checkout, install the development tool locally and run the replay.

```sh
npm install --prefix . --no-save --package-lock=false playwright-core@1.66.1
node tests/browser.cjs
```

Pass a standalone HTML filename as the first argument to test a bundle instead of `index.html`. To test a deployed copy, set the environment variable `BRAMBLE_TEST_URL` to the full-stage URL. The replay uses an isolated headless profile and controlled animation timing. It exercises two full runs and the note menu. It does not measure live frame rate.
