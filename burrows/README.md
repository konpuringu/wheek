# Wheek! — The Burrows

Pepper packed an emergency carrot. Biscuit would like to know how soon they can have an emergency.

**[Play Wheek!](https://konpuringu.github.io/wheek/)** · [Download all three worlds](https://github.com/konpuringu/wheek/raw/refs/heads/combined/Wheek.html)

Clear all 18 stages in **The Picnic** to open **The Burrows** on the title screen. Any star rating counts. You can return to the selector with **Pause → Choose world**.

Dig through 18 puzzles with Biscuit and Pepper. Eat every hay bale and ring treat, then get the carrot. Either pig can finish. Every clear opens the next stage, right through to the ending. Clear them all to open [The Frosty Orchard](../orchard/README.md).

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

## Development

The combined game uses the [common build, offline installer and test instructions](../README.md#build-and-test). The maps are in [levels.js](src/levels.js). Movement, undo, hints and animation all use the same [settled puzzle positions](src/engine.js). The solver prefers fewer switches when two solutions take the same number of moves. The tests check every reachable winning position in all five team stages to ensure the other pig can get back to the carrot.

## Soundtrack

| Track | Where it plays |
| --- | --- |
| [Root Vegetable Rag](grotto.mp3) | Glowcap Grotto |
| [Bumblebee Waltz](honeybell.mp3) | Honeybell Hollow |
| [Water Sky](starfall.mp3) | Starfall Springs |
| [Room for Two](duet.mp3) | Ending |
| [Make a Wheek](parade.mp3) | All 54 stars |

To render the five tracks again, use the [original music setup](../README.md#music-and-fonts). From the music directory, run `python3 burrows.py` and `python3 underworld.py`. Both scripts copy their finished recordings into this directory. To redraw the Home Screen icons, run `node burrows/tools/icons.cjs` from the repository root. Rebuild after changing either.
