"""Root Vegetable Rag • Glowcap Grotto. Run from music/ with general.sf2."""
from pathlib import Path
import shutil

# Use the same FluidSynth player and loop renderer as the picnic scores.
exec(Path('music.py').read_text().split('# Clover Creek')[0])

# Clarinet, marimba, pizzicato, nylon guitar, upright bass, bassoon, celesta,
# strings, flute and a very small percussion section. D major, lightly swung.
band = [(71,93,57,41),(12,89,76,48),(45,84,40,32),(24,86,85,32),(32,89,64,20),
        (70,81,48,45),(8,68,87,57),(48,69,73,55),(73,81,68,47),(0,65,56,29)]
# Bass and fifth, followed by close voicings for the inner parts.
harmony = {
    'D': (38,45,54,57,62,64), 'F': (42,49,52,57,61,66),
    'B': (35,42,54,57,59,62), 'A': (33,40,55,57,61,64),
    'G': (43,50,55,59,62,66), 'E': (40,47,52,55,59,62),
    'C': (36,43,52,55,60,64), 'D7':(38,45,54,57,60,62)
}
a = 'D F B A G D E A'.split()
b = 'G A F B E F G A'.split()
c = 'B F G D C G E A'.split()
chords = a + a + b + c + a
song(5,116,4,'F# C#',band,chords,.075)
# Short phrases leave holes for Pepper's lower, slightly late answers.
phrases = [
 ['F.A.d-AG','F-EC.AC-','DB.A.FDE','C-E-A---','B.d.B-AG','F-A-D..F','GE.B.AGF','E---.ADE'],
 ['F.A.d-FG','A-EC.FA-','B.d.c-BA','G-E-A---','B.d.g-fe','d-A-F..A','BE.G.FED','C--E.A-c'],
 ['d---B.AG','c-e-d-cA','A---F.EA','B-d-c-BA','G---.BAG','F-c-A-FE','D-G-B.d-','c---A-FE'],
 ['D-F.B-AF','C-E.A-FE','D-G.B-AG','F---.DEF','G-E.C-DG','B-G.D..G','B-AGF-ED','E---.ACD'],
 ['F.A.d-AG','F-EC.AC-','DB.A.FDE','C-E-A--A','B.d.g-fe','d-A-F..A','G-B-E-GF','E-C-D.DE']
]
for j,name in enumerate(chords):
    part,z=divmod(j,8)
    bass,fifth,*v=harmony[name]
    t=j*4
    line=phrases[part][z]
    lead=[0,1,8,5,0][part]
    melody(lead,j,line,[75,85,76,78,77][part],0,.92 if part==2 else .81)
    # An octave of sparkle on selected attacks, like little water drops.
    if part in (1,4) or z in (0,4):
        echo=''.join(k if n in (0,4) else '.' for n,k in enumerate(line))
        melody(6,j,echo,57,12,.8)
    if part in (2,4):
        for n in v[:3]:
            note(7,t,n+12,3.84,39 if part==2 else 32)
    if part==3:
        note(4,t,bass,2.72,64)
        for m,n in enumerate([fifth,*v,v[2],v[1],v[0]]):
            note(3,t+m/2,n+12,.71,61-9*(m%2))
        for m in (1,3):
            note(9,t+m,70,.19,43)
        if z%2:
            for m,n in enumerate(v):
                note(1,t+2+m*.5,n+12,.4,56+3*m)
    else:
        for half in range(2):
            at=t+half*2
            note(4,at,fifth if half else bass,.88,74-6*half)
            note(2,at,v[half],.5,70)
            for m,n in enumerate(v[1:]):
                note(3,at+1+m*.024,n+12,.37,59-4*half)
            note(9,at,36,.24,58-9*half)
            note(9,at+1,37,.22,53)
            note(9,at+.5,42,.12,41)
            note(9,at+1.5,70,.19,42)
        if z in (1,3,5,7):
            for m,n in enumerate([v[0],v[2],v[1]]):
                note(0 if part==1 else 1,t+2.5+m/2,n+(0 if part==1 else 12),.29,58+m*3)
        if part in (0,1,4) and z in (0,2,5,6):
            for m,n in enumerate([v[0],v[1],v[0]]):
                note(5,t+1.5+m*.5,n,.32,53+3*m)
    if z==7:
        note(4,t+3,45,.36,61)
        note(4,t+3.5,37,.34,57)
        note(9,t+3.5,54,.16,41)
write()
shutil.copyfile('5.mp3','../burrows/grotto.mp3')
