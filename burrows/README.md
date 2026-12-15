# Wheek! — The Burrows

Pepper packed an emergency carrot. Biscuit would like to know how soon they can have an emergency.

**[Download the standalone game](https://github.com/konpuringu/wheek/raw/refs/heads/burrows/burrows/Burrows.html)** and open `Burrows.html` in a desktop browser. The game, music, artwork and fonts are all in that file.

![Biscuit and Pepper at the entrance to Glowcap Grotto](docs/title.png)

## Explore Glowcap Grotto

Walk into the soft brown soil to dig. Purple stone stays put. Eat every hay bale and ring treat, then pick up the carrot. Either pig can finish.

| Puzzle | What to look for | Three stars |
| --- | --- | ---: |
| First Dig | A rock you can push sideways | 15 moves |
| Mind the Plop | Soil holding up a rock | 22 moves |
| Rock ’n’ Roll | A stack that can topple | 17 moves |
| Pocket Express | Two ends of a glowing tunnel | 31 moves |
| Double Dig | A job for Pepper | 23 moves |

Any finish opens the next puzzle. Match the shortest route for three stars, take one to four extra moves for two, or finish in more moves for one. Switching pigs is free. Pause to see the targets or replay a cartoon.

![A boulder comes to rest on Biscuit in Mind the Plop](docs/grotto.png)

### How rocks move

Push one rock sideways into an empty space. After each step the rocks settle before your next move. A rock drops straight down. If it's sitting on another rock, it can roll off when both the side and the diagonal below are clear. Left wins a tie. The lowest movable rock goes first, then the leftmost at that height.

Soil, uneaten snacks, tunnels and pigs all hold rocks up. A rock on your head makes a fine hat. Step away and it drops. Take as long as you like to decide.

### Controls

| Action | Controls |
| --- | --- |
| Move or dig | Arrows, WASD, swipe, tap a tile or use the phone controls |
| Switch pigs | Space, the swap button or tap your friend |
| Pet the active pig | Tap the pig with the heart |
| Hint | H or **Hint** |
| Undo a turn, including all the rocks | Z, Backspace or **Undo** |
| Restart | R or **Restart** |
| Stages | M or the four squares |
| Pause | Esc or P |
| Skip a cartoon | Esc, Enter, Space or **Skip** |

Tapping a floor tile asks your pig to walk there without pushing. Tap a rock to try a push. **Hint** finds a shortest route from where you are. If a rock has sealed off a snack, **Rewind** takes you to the last position you could still solve.

## Run the web game

From the repository root, start a local server and open [the prototype](http://localhost:3000/burrows/).

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

For offline play, the web build needs HTTPS or localhost. On iOS, use Safari’s **Share → Add to Home Screen**, then open the new icon online once. Wait for **Ready offline**. Safari, an installed app and a downloaded file can have separate saves. The web game also offers **Pause → Save offline copy**.

The five stages are a standalone prototype. They save to `wheek-burrows-v1` and use a service worker scoped to this directory with its own cache prefix. The original [Wheek!](https://konpuringu.github.io/wheek/) keeps its `wheek-v1` progress. There is no unlock requirement between the games.

## Development

[The maps](src/levels.js) and [rules](src/engine.js) live here. The solver and the animator use the same turn function. The solver searches settled positions by move count, allowing a free switch before each step. Animation replays the push, roll and fall events in order. Undo restores the entire position from before the turn.

Both games use the original [pixel sprites](../src/art.js), [character animation](../src/actors.js), [cartoon cast](../src/cast.js), [mixer](../src/mixer.js), controls and interface components. The [grotto tiles](src/grotto.js), [cave scenery](src/landscape.js), [sound effects](src/audio.js) and [cartoons](src/film.js) belong to this adventure.

Run these commands from the repository root with Node.js 18 or newer. The build verifies each solution and generates the web game, standalone download and offline cache list.

```sh
node burrows/tools/build.cjs
node burrows/tools/build.cjs --check
node burrows/tests/engine.cjs
node tools/build.cjs --check
```

The engine tests check the minimum move counts independently, disable mechanics to catch unintended shortcuts, and verify that the two opening puzzles have no dead ends. The optional browser tests use Playwright. They handle their own pages and test servers.

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium webkit
node burrows/tests/playthrough.cjs
node burrows/tests/offline.cjs
node burrows/tests/playthrough.cjs --webkit
node burrows/tests/offline.cjs --webkit
```

The new theme is [Root Vegetable Rag](grotto.mp3). To render it again, use the [original music setup](../README.md#music-and-fonts) and run `python3 burrows.py` in `music/`. To redraw the Home Screen icons, run `node burrows/tools/icons.cjs` from the repository root. Rebuild after changing either.
