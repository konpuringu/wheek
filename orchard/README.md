# Wheek! — The Frosty Orchard

Biscuit has learned to skate. Pepper would like to know if he's learned to stop.

Clear all 18 stages of [The Burrows](../burrows/README.md) at any star rating to open **The Frosty Orchard** in [Wheek!](https://konpuringu.github.io/wheek/). Biscuit and Pepper have one winter day to skate from Pippin Pond to Aurora Ridge.

## One winter day

| Stages | Where | What to try |
| --- | --- | --- |
| 1–6 | Pippin Pond | Catch snacks in a single glide, nudge snowballs and put a friend on braking duty. |
| 7–12 | Lantern Village | Ride a gust around a corner. The wind can deliver a snowball too. |
| 13–18 | Aurora Ridge | Decide who gets the first and only stop on each patch of star snow. |

<p>
  <img width="32%" alt="Morning at Pippin Pond" src="docs/first.png">
  <img width="32%" alt="A turning wind in Lantern Village" src="docs/village.png">
  <img width="32%" alt="A patch of star snow on Aurora Ridge" src="docs/ridge.png">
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

## Development

See the [shared build and test instructions](../README.md#build-and-test). The [engine](src/engine.js) uses the same glide for touch controls, keyboard moves and the shortest-path solver. Run `node orchard/tests/playthrough.cjs --live` to play all 18 puzzles with keyboard input and watch every cartoon in real time.

## Art and music

The [rink](src/island.js), [winter landscapes](src/panorama.js), [pixel art](src/winter.js), [scarves](src/scarf.js) and [cartoons](src/film.js) are drawn in code.

| Music | Scene |
| --- | --- |
| [Mittens for Two](mittens.mp3) | Pippin Pond |
| [The Cider Bell](bell.mp3) | Lantern Village |
| [A Pocket of Sky](sky.mp3) | Aurora Ridge |
| [One More Lap](lap.mp3) | Snowpig intermission |
| [Half for You](half.mp3) | Finale |
| [The Golden Crunch](crunch.mp3) | Medal ceremony |

To render the six recordings, follow the [music setup](../README.md#music-and-fonts). Run `python3 orchard.py` and `python3 winter.py` from [music](../music), then rebuild.
