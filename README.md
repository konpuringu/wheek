# Wheek! — The Frosty Orchard

Biscuit has learned to skate. Pepper would like to know if he's learned to stop.

[Download the standalone game](https://github.com/konpuringu/wheek/raw/refs/heads/frosty-orchard/Wheek.html) and open `Wheek.html` in a browser. The file includes the artwork, fonts and music.

![Biscuit and Pepper in their winter scarves](orchard/docs/title.png)

This branch is the **standalone 18-stage game**. Biscuit and Pepper have one winter day to skate from Pippin Pond to Aurora Ridge. [The Picnic and The Burrows](https://konpuringu.github.io/wheek/) are still available in the published game.

## One winter day

| Stages | Where | What to try |
| --- | --- | --- |
| 1–6 | Pippin Pond | Catch snacks in a single glide, nudge snowballs and put a friend on braking duty. |
| 7–12 | Lantern Village | Ride a gust around a corner. The wind can deliver a snowball too. |
| 13–18 | Aurora Ridge | Decide who gets the first and only stop on each patch of star snow. |

<p>
  <img width="32%" alt="Morning at Pippin Pond" src="orchard/docs/first.png">
  <img width="32%" alt="A turning wind in Lantern Village" src="orchard/docs/village.png">
  <img width="32%" alt="A patch of star snow on Aurora Ridge" src="orchard/docs/ridge.png">
</p>

## On the ice

A whole glide counts as **one move**. Slide across the blue ice, picking up every bale of hay and ring treat along the way. White snowflake patches stop you. Trees, the edge of the pond and the other pig can stop you too. Save the carrot for last.

- **One tap, one glide.** Tap any tile your pig will cross on the next glide, even around a bend. If it takes several glides to get there, your pig stays put. Choose the next direction at each stop.
- Glide up to a snowball, then tap it to give it a nudge. It rolls away while you take its old spot. Snowballs stop before snacks.
- Tap Pepper or press **Space** to switch for free. The heart shows whose turn it is. Try parking one pig where the other needs to turn.
- Follow a **golden arrow** to turn mid-glide. Approaching against the wind stops you just before the arrow.
- **Pink star snow** stops the first pig or snowball to reach it, then becomes ice. Undo brings the snow back.
- Aim for the shortest route to earn three stars. One to four extra moves earns two stars. Every other finish earns one. Pause to see the target.
- Finish all 18 puzzles to see the ending. The seventh cartoon is a bonus for earning **54 stars**. **Pause → Cutscenes** lets you replay the cartoons you've reached, including any you skipped.

| Action | Controls |
| --- | --- |
| Move | Arrow keys, WASD, direction buttons or swipe |
| Glide across a tile | Tap it if you can reach it in one glide |
| Switch pigs | Space, the green button or tap the other pig |
| Give a pig a pat | Tap the active pig |
| Hint from the current position | H or Hint |
| Undo a whole move | Z or Backspace |
| Restart | R |
| Choose a stage | M |
| Pause | Esc or P |
| Skip a cartoon | Esc, Enter, Space or Skip |

The orchard uses its own `wheek-orchard-v1` save. If you played the six-stage preview in the same browser at the same address, your scores and unfinished moves carry over. The snowpig cartoon returns as an intermission. The medal ceremony now needs all 54 stars.

The original `wheek-v1` and `wheek-burrows-v1` checkpoints stay separate. Mute and motion preferences are shared on the same browser origin. Choose **Pause → Motion → Full** to play with all the animations when your device has Reduce Motion turned on.

## Run the web version

From the repository root, start a local server and visit [localhost:3000](http://localhost:3000/).

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

For web hosting, serve `index.html`, `Wheek.html`, `manifest.webmanifest`, `sw.js`, `icons/` and the six `orchard/*.mp3` recordings over HTTPS. Wait for **Ready offline** on the title screen before disconnecting. On iPhone, use Safari's **Share → Add to Home Screen** and open the app once while online. **Pause → Save offline copy** downloads a self-contained copy of the game. Progress is stored in the browser where you play.

## Build and test

[The build](tools/build.cjs) registers only the [orchard](orchard/src/world.js) and computes the shortest routes using its [rules](orchard/src/engine.js) and [maps](orchard/src/levels.js). It shares the original pixel pigs, cartoon cast, controls, menus, scoring and audio mixer with the [combined branch](https://github.com/konpuringu/wheek/tree/combined). The earlier worlds' source files and recordings remain in the repository for future integration. Their levels, scenes and recordings are excluded from both game builds and the offline cache.

With Node.js 18 or newer, run the following from the repository root.

```sh
node tools/build.cjs
node tools/build.cjs --check
node orchard/tests/engine.cjs
```

The engine test explores every reachable position. It checks the star targets, verifies that the new mechanics matter on optimal routes and makes sure every position has a way to finish. On every team puzzle it checks that the other pig can glide over to share the carrot after every finish, even if the winner and snowball stay put.

The browser tests use Playwright and run their own local or in-memory servers.

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium webkit
node orchard/tests/playthrough.cjs
node orchard/tests/playthrough.cjs --webkit
node orchard/tests/playthrough.cjs --live
node orchard/tests/offline.cjs
node orchard/tests/offline.cjs --webkit
```

The default playthrough follows hints, then returns to improve an earlier score for the bonus. The live version uses keyboard input and watches each cartoon in real time. The offline test shuts down the server, reopens a saved puzzle, checks the music, undoes a move on star snow and compares the downloaded game with the build.

## Art and music

The [rink](orchard/src/island.js), [winter landscapes](orchard/src/panorama.js), [pixel art](orchard/src/winter.js), [scarves](orchard/src/scarf.js) and [cartoons](orchard/src/film.js) are drawn in code. Regenerate the Home Screen icons with `node tools/icons.cjs` and rebuild after changing the artwork.

| Music | Scene |
| --- | --- |
| [Mittens for Two](orchard/mittens.mp3) | Pippin Pond |
| [The Cider Bell](orchard/bell.mp3) | Lantern Village |
| [A Pocket of Sky](orchard/sky.mp3) | Aurora Ridge |
| [One More Lap](orchard/lap.mp3) | Snowpig intermission |
| [Half for You](orchard/half.mp3) | Finale |
| [The Golden Crunch](orchard/crunch.mp3) | Medal ceremony |

The six recordings are included. To record them again on Linux, install NumPy, FluidSynth (`libfluidsynth.so.3`) and FFmpeg. Put [GeneralUser GS](https://www.schristiancollins.com/) by S. Christian Collins at `music/general.sf2`. Run `python3 orchard.py` and `python3 winter.py` from [music](music), then rebuild the game.

[GeneralUser GS license](music/general.LICENSE) · [Fredoka license](assets/fonts/fredoka.LICENSE) · [Lilita One license](assets/fonts/lilita.LICENSE)
