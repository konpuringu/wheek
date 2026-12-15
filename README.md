# Wheek!

Help Biscuit and Pepper push crates, build bridges, and snack their way through 18 puzzles. Eat all the hay and ring treats before taking the carrot.

**[Download Wheek.html](https://github.com/konpuringu/wheek/raw/refs/heads/main/Wheek.html)** and open the saved file in a modern browser. The game, illustrations, and five music tracks are all in that one file.

![Biscuit on the first puzzle at Clover Creek](docs/wheek.png)

## How to play

Push a crate into water to make a bridge, or park it on a flower to hold a gate open. When Pepper joins in, either pig can finish the puzzle. The heart marks the active pig.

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

Finish a puzzle in the fewest moves for **three stars**. One to four extra moves earns two stars. Every other finish earns one. Switching pigs is free. Pause to see the targets for the current stage.

Your browser saves your position and best scores locally. Clear stage 18 to see the ending. Collect all **54 stars** in any order for a bonus ending. Replay unlocked scenes from **Pause → Cutscenes**.

## Run the web version

From the repository root, start a local web server and open [localhost:3000](http://localhost:3000/).

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

For static hosting, serve `index.html`, `Wheek.html`, and `tune0.mp3` through `tune4.mp3` together. The web version loads music as needed. **Pause → Save offline copy** downloads the single-file version.

## Build and test

Edit the files in [src](src). The maps live in [levels.js](src/levels.js). The build runs the puzzle solver to compute hints and three-star targets. It needs Node.js 18 or newer and uses only built-in modules.

```sh
node tools/build.cjs          # Rebuild both HTML files
node tools/build.cjs --check  # Check that the committed builds match the source
node tests/optimal.cjs        # Independently verify the minimum moves for each puzzle
```

The optional browser tests use Playwright and Chromium. Start the local server above for the ratings test.

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/playthrough.cjs
node tests/ratings.cjs
```

The offline playthrough solves all 18 puzzles and checks the music, cutscenes, and saved progress. The ratings test covers star thresholds, replays, and earning the final star on different stages.

## Music and fonts

The score scripts are in [music](music). The rendered MP3s are ready to play. To render the music again on Linux, install NumPy, FluidSynth (`libfluidsynth.so.3`), and FFmpeg. Place [GeneralUser GS](https://www.schristiancollins.com/) by S. Christian Collins in `music/general.sf2`. From the `music` directory, run `python3 music.py` and `python3 curtain.py`. Copy the resulting `0.mp3` through `4.mp3` to the matching `tune0.mp3` through `tune4.mp3` in the repository root and rebuild.

[GeneralUser GS license](music/general.LICENSE) · [Fredoka license](assets/fonts/fredoka.LICENSE) · [Lilita One license](assets/fonts/lilita.LICENSE)
