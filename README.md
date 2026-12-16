# Wheek!

**[Play Wheek!](https://konpuringu.github.io/wheek/)** · [Download all three worlds in one HTML file](https://github.com/konpuringu/wheek/raw/refs/heads/combined/Wheek.html)

Biscuit is hungry. Pepper has packed an emergency carrot. Join them for 54 puzzles, 162 stars and 17 little cartoons.

![Biscuit and Pepper on the world selection screen](docs/worlds.png)

## Choose a world

**The Picnic** is open from the start. Push crates, build bridges and operate flower switches through Clover Creek, Maple Hollow and Moonberry Lake.

**[The Burrows](burrows/README.md)** opens once you finish all 18 Picnic stages. Dig tunnels, fill honey pots and turn gravity upside down in Glowcap Grotto, Honeybell Hollow and Starfall Springs. One star per stage is enough to get in.

**[The Frosty Orchard](orchard/README.md)** opens once you finish all 18 Burrows stages at any star rating. Skate across Pippin Pond, follow the wind through Lantern Village and find the last patch of star snow on Aurora Ridge.

Each button shows the carrots and stars collected in that world. Select a world to pick up where you left off. To switch, use **Pause → Choose world**. On a keyboard, use the arrow keys to choose and Enter or Space to start.

## Play offline on iPhone or iPad

1. Open [Wheek!](https://konpuringu.github.io/wheek/) in Safari while online.
2. Tap **Share → Add to Home Screen**. Leave **Open as Web App** on if shown, then tap **Add**.
3. Open the Biscuit icon while still online. Wait for **Ready offline** on the title screen. Now you can play all three worlds and hear all 16 tracks without a connection.

Keep using the Home Screen icon for the same save. Safari and the installed app can have separate storage. If iOS clears the saved files, open the app online again to download them.

## How to play

Eat all the hay and ring treats, then take the carrot. In The Picnic, a crate can bridge a stream or hold a flower switch. In The Burrows, dig through soft soil and push rocks sideways. When Pepper joins in, either pig can finish the puzzle. The heart marks the active pig.

| Action | Controls |
| --- | --- |
| Move | Arrow keys, WASD, tap a tile, or swipe |
| Switch pigs | Space or tap the other pig |
| Get a hint | H or **Hint** |
| Undo | Z or Backspace |
| Restart the puzzle | R |
| Choose a stage | M |
| Pause | Esc or P |
| Skip a scene | Esc, Enter, Space, or **Skip** |

In The Picnic and The Burrows, tap a reachable tile and your pig walks there. In The Frosty Orchard, **one tap means one glide**. Tap anywhere along the next glide, even around a windy corner. If the trip would take more than one glide, your pig waits for a closer tap.

Finish a puzzle in the fewest moves for **three stars**. One to four extra moves earns two stars. Every other finish earns one. Switching pigs is free. Pause to see the targets for the current stage.

**Full** motion is the default, even if your device has Reduce Motion on. In **Pause → Motion**, choose **System** to follow the device or **Reduced** for quieter animations. Your choice applies to all three worlds, the title screen and cutscenes. Wheek! remembers it in the browser or Home Screen app where you set it.

Each world has its own ending after stage 18 and a bonus cartoon for all **54 stars** in that world. **Pause → Cutscenes** shows only the cartoons you have reached in the current world. Skipping one still adds it to the gallery.

Wheek! keeps the original saves for The Picnic (`wheek-v1`), The Burrows (`wheek-burrows-v1`) and The Frosty Orchard (`wheek-orchard-v1`). Each world remembers its best scores, unfinished moves, volume levels and cutscenes. Mute and motion are shared. If you finished The Burrows here, you can go straight to the Orchard. Saves stay in the same browser and site. A downloaded file, another device or a different site can have its own save.

<details>
<summary>Returning on a different device?</summary>

Tap or click the **Wheek!** logo three times on the title screen, then choose **Open all worlds**. You can also use [Pepper’s shortcut](https://konpuringu.github.io/wheek/#all-worlds). Stages, stars and cartoons still come from playing. Use the same three taps and choose **Restore world locks** to return to normal progression. All three saves stay intact.

</details>

## Run the web version

From the repository root, start a local web server and open [localhost:3000](http://localhost:3000/).

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

GitHub Pages serves the root of the publication branch. The combined game is developed on [`combined`](https://github.com/konpuringu/wheek/tree/combined). The separate games remain on [`main`](https://github.com/konpuringu/wheek/tree/main), [`burrows`](https://github.com/konpuringu/wheek/tree/burrows) and [`frosty-orchard`](https://github.com/konpuringu/wheek/tree/frosty-orchard).

For other static hosts, serve `index.html`, `Wheek.html`, `manifest.webmanifest`, `sw.js`, `icons/`, the five `tune*.mp3` files, the five `burrows/*.mp3` files and the six `orchard/*.mp3` files over HTTPS. **Pause → Save offline copy** downloads a self-contained version of all three worlds.

## Build and test

The shared [world selector](src/selector.js), [session](src/session.js), [gallery](src/story.js) and [scores](src/ratings.js) use the same canvas, controls and audio mixer. The [Picnic](src/world.js), [Burrows](burrows/src/world.js) and [Orchard](orchard/src/world.js) definitions describe their respective saves, areas and cartoon milestones. Each world contributes its own maps, rules, solver, illustration and music to the [build](tools/build.cjs). The build runs all three solvers to compute hints and three-star targets.

Use Node.js 18 or newer from the repository root.

```sh
node tools/build.cjs
node tools/build.cjs --check
node tests/optimal.cjs
node burrows/tests/engine.cjs
node orchard/tests/engine.cjs
```

The browser tests use Playwright. Start the local server above for the ratings test.

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium webkit
node tests/worlds.cjs
node tests/shortcut.cjs
node tests/motion.cjs
node tests/playthrough.cjs
node burrows/tests/playthrough.cjs
node orchard/tests/playthrough.cjs
node tests/ratings.cjs
node burrows/tests/endings.cjs
node tests/offline.cjs
```

The worlds test follows hints across all 54 stages, checks both unlocks with fewer than 54 stars, verifies the galleries and loads legacy saves. The shortcut test checks both ways to open the worlds, restores the locks and compares tap controls. The motion test checks device changes and saved choices. Use `--standalone` to test motion in the download. The offline test shuts down its server, switches between worlds and checks the downloaded file. These tests and the Burrows and Orchard browser tests also accept `--webkit`.

To redraw the icons from Biscuit's cutscene artwork, run `node tools/icons.cjs` with Playwright and Chromium installed, then rebuild.

## Music and fonts

The score scripts are in [music](music). The rendered MP3s are ready to play. To render the music again on Linux, install NumPy, FluidSynth (`libfluidsynth.so.3`), and FFmpeg. Place [GeneralUser GS](https://www.schristiancollins.com/) by S. Christian Collins in `music/general.sf2`. From the `music` directory, run `python3 music.py` and `python3 curtain.py`. Copy the resulting `0.mp3` through `4.mp3` to the matching `tune0.mp3` through `tune4.mp3` in the repository root. Run `python3 burrows.py` and `python3 underworld.py` for The Burrows, then `python3 orchard.py` and `python3 winter.py` for The Frosty Orchard. Rebuild after changing any recording.

[GeneralUser GS license](music/general.LICENSE) · [Fredoka license](assets/fonts/fredoka.LICENSE) · [Lilita One license](assets/fonts/lilita.LICENSE)
