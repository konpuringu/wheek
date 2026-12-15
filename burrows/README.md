# Wheek! — The Burrows

Pepper packed an emergency carrot. Biscuit would like to know how soon they can have an emergency.

**[Download the standalone game](https://github.com/konpuringu/wheek/raw/refs/heads/burrows/burrows/Burrows.html)** and open `Burrows.html` in a desktop browser. The game, music, artwork and fonts are all in that file.

![Biscuit and Pepper at the entrance to Glowcap Grotto](docs/title.png)

Dig through 18 puzzles with Biscuit and Pepper. Eat every hay bale and ring treat, then get the carrot. Either pig can finish. Every clear opens the next stage, right through to the ending.

**Going for all 54 stars?** Match the shortest route for three stars, take one to four extra moves for two, or finish in more moves for one. Switching pigs is free. Your best score sticks. The last star unlocks a bonus cartoon, whichever stage you earn it on. Visit **Pause → Cutscenes** to replay the four intermissions and both endings as you unlock them.

## Three stops on the way to lunch

### 1–6 · Glowcap Grotto

Walk into soft brown soil to dig. Stone walls stay put. Push a boulder sideways into an empty space, dig away its support or send it rolling off a stack. Hop into a glowing tunnel to pop out the other end. Pepper joins the expedition in Double Dig.

![A boulder comes to rest on Biscuit in Mind the Plop](docs/grotto.png)

### 7–12 · Honeybell Hollow

The bees have locked the pantry. Roll, push or drop a rock into each honey pot to open the striped gate. Pigs can cross any pot. A full pot gets a check mark and can support another rock.

![Biscuit, two honey pots and a locked gate in Two for Tea](docs/honeybell.png)

### 13–18 · Starfall Springs

Step onto a star to flip gravity for every rock. Look at the arrows on both sides of the board. A rock can even roll along the ceiling! On team stages, one pig can work the star while the other lines up a push.

![Pepper and Biscuit at the crystal springs in Star Partners](docs/starfall.png)

### How rocks move

After each step, rocks settle before your next move. A rock falls straight in the direction of gravity. If another rock blocks it, it can roll off when both the side and the next diagonal space are clear. Left wins a tie. The movable rock furthest along gravity goes first, then the leftmost at that height.

Soil, uneaten snacks, tunnels, stars and pigs all hold rocks up. A rock on your head makes a fine hat. Step away and it drops. Take as long as you like to decide.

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

From the repository root, start a local server and open [The Burrows](http://localhost:3000/burrows/).

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

For offline play, the web build needs HTTPS or localhost. On iOS, use Safari’s **Share → Add to Home Screen**, then open the new icon online once. Wait for **Ready offline**. Safari, an installed app and a downloaded file can have separate saves. The web game also offers **Pause → Save offline copy**.

The Burrows keeps the first five puzzles and their saved scores from the prototype. It saves to `wheek-burrows-v1` and uses a service worker scoped to this directory with its own cache prefix. The original [Wheek!](https://konpuringu.github.io/wheek/) keeps its `wheek-v1` progress. There is no unlock requirement between the games.

## Development

[The maps](src/levels.js) and [rules](src/engine.js) live here. The solver and the animator use the same turn function. The solver searches settled positions by move count, preferring fewer switches when two routes take the same number of steps. Animation replays the push, roll and fall events in order. Undo restores the entire position from before the turn.

Both games use the original [pixel sprites](../src/art.js), [character animation](../src/actors.js), [cartoon cast](../src/cast.js), [mixer](../src/mixer.js), controls and interface components. The [tiles](src/grotto.js), [puzzle objects](src/devices.js), [grotto](src/landscape.js), [hollow and springs](src/worlds.js), [sound effects](src/audio.js), [cartoons](src/film.js) and [ending animations](src/finale.js) belong to this adventure.

Run these commands from the repository root with Node.js 18 or newer. The build verifies each solution and generates the web game, standalone download and offline cache list.

```sh
node burrows/tools/build.cjs
node burrows/tools/build.cjs --check
node burrows/tests/engine.cjs
node tools/build.cjs --check
```

The engine tests check the minimum move counts independently, disable mechanics to catch unintended shortcuts, and verify that the two opening puzzles have no dead ends. They also check every winning position on all five team stages to make sure the pigs can reunite by the carrot. The optional browser tests use Playwright. They handle their own pages and test servers.

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium webkit
node burrows/tests/playthrough.cjs
node burrows/tests/endings.cjs
node burrows/tests/offline.cjs
node burrows/tests/playthrough.cjs --webkit
node burrows/tests/endings.cjs --webkit
node burrows/tests/offline.cjs --webkit
```

## Soundtrack

| Track | Where it plays |
| --- | --- |
| [Root Vegetable Rag](grotto.mp3) | Glowcap Grotto |
| [Bumblebee Waltz](honeybell.mp3) | Honeybell Hollow |
| [Water Sky](starfall.mp3) | Starfall Springs |
| [Room for Two](duet.mp3) | Ending |
| [Make a Wheek](parade.mp3) | All 54 stars |

To render the five tracks again, use the [original music setup](../README.md#music-and-fonts). From the music directory, run `python3 burrows.py` and `python3 underworld.py`. Both scripts copy their finished recordings into this directory. To redraw the Home Screen icons, run `node burrows/tools/icons.cjs` from the repository root. Rebuild after changing either.
