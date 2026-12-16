"""Mittens for Two, One More Lap and The Golden Crunch. Original 3/4 music for The Frosty Orchard."""
from pathlib import Path
import shutil

# Reuse the original loop renderer. Work in music/ with GeneralUser GS as general.sf2.
exec(Path('music.py').read_text().split('# Clover Creek')[0])

# Two woodwind skaters, a celesta and glockenspiel, harp, soft pizzicato,
# double bass, strings, a musical box and brushed percussion.
players = [(71,94,55,44), (73,86,77,54), (8,83,46,57), (9,54,86,58),
           (46,85,84,47), (45,86,47,34), (32,80,61,24), (48,69,73,59),
           (10,57,50,66), (0,64,53,33)]
# Bass, fifth, and four notes under the melody
voicing = {
 'G':(43,50,55,59,62,69), 'D':(38,45,54,57,62,64), 'Em':(40,47,55,59,62,64),
 'Bm':(35,42,54,59,62,66), 'C':(36,43,55,59,60,64), 'Am':(33,40,55,57,60,64),
 'G/B':(35,43,55,59,62,67), 'D7':(38,45,54,57,60,62), 'A':(33,40,55,57,61,64),
 'D/F':(42,45,54,57,62,66), 'B7':(35,42,54,57,63,66), 'F':(41,48,53,57,60,64)
}
verse = 'G D/F Em Bm C G/B Am D7'
middle = 'C D Bm Em Am G/B A D'
drift = 'Em Bm C G F C Am D7'
coda = 'C D Bm Em Am D7 G D7'
# Each character is an eighth note. The three rising notes stand for the
# little push, push, glide in the first long crossing of the pond.
a = ['G.B.d-', 'c-B-A-', 'G.B.e-', 'd---.B', 'c-edcB', 'B-AGD-', 'E-G.BA', 'A--.DF']
a2= ['G.B.d-', 'c-B-Ad', 'e-B.GA', 'B---.A', 'G-ec.B', 'd-B.AG', 'A-c.BA', 'F---.D']
b = ['e---dc', 'd-A.FA', 'B--ABd', 'G---.B', 'c-E.AB', 'd-B.GB', 'e---ed', 'A---.B']
b2= ['e-ge.c', 'd---AF', 'B-d.f-', 'e--dBG', 'A-c.ed', 'B---AG', 'E-A.Be', 'd---.F']
c = ['G-EB.A', 'F-D.AB', 'G-ec.E', 'D---.G', 'A-c.AG', 'E-G.cB', 'A-BcBA', 'D---EF']
tag=['G.ce.g', 'f-ed.A', 'd-B.FA', 'G--.BA', 'c-.AGE', 'F-A.cA', 'G---.B', 'A-DF.A']
parts = [verse,verse,middle,middle,drift,verse,coda]
lines = [a,a2,b,b2,c,a,tag]
chords = ' '.join(parts).split()
song(10,112,3,'F#',players,chords,.022)
for j,h in enumerate(chords):
    part,bar=divmod(j,8)
    t=3*j
    bass,fifth,*v=voicing[h]
    lead=[0,2,1,0,2,1,0][part]
    line=lines[part][bar]
    melody(lead,j,line,[76,86,76,80,78,75,74][part],0,.92 if part in (2,4) else .81)
    # The glock catches just the first note. A quiet answer fills long rests.
    if part in (0,3,5,6) and bar%2==0:
        melody(3,j,line[0]+'.....',49,12,.61)
    if part in (1,3,5) or part==6 and bar<6:
        for k,n in enumerate(v[:3]):
            note(7,t+.02*k,n+12,2.91,34 if part==1 else 39)
    if part==4:
        # A few bars on tiptoe before the full theme returns.
        note(6,t,bass,2.3,55)
        for k,n in enumerate([0,1,2,3,2,1]):
            note(4,t+k*.5,v[n]+(0 if k==0 else 12),.67,58-6*(k%2))
        if bar%2:
            note(1,t+1,v[0]+12,1.79,50)
            note(8,t+2.5,v[1]+24,.31,45)
        continue
    note(6,t,bass,1.32,70)
    note(5,t,v[0],.47,67)
    for beat in (1,2):
        for k,n in enumerate(v[1:]):
            note(5 if k<2 else 4,t+beat+.016*k,n+(12 if k==2 else 0),.36,60-5*(beat-1)-4*k)
        if part in (0,2,5,6):
            note(9,t+beat,70,.18,35+7*(beat==1))
    if part in (1,3,5):
        note(9,t,36,.32,45)
        note(9,t+2,37,.2,37)
        note(9,t+.5,54,.12,32)
        note(9,t+2.5,54,.12,29)
    if bar in (1,3,7) or part==2:
        for k,n in enumerate([v[0],v[2],v[1]]):
            note(2 if lead!=2 else 0,t+1.5+k*.5,n+(12 if lead!=2 else 0),.31,50+4*k)
    if part in (3,5) and bar%2==0:
        melody(8,j,line,39,12,.75)
    if bar%2:
        note(6,t+2.5,fifth,.38,54)
write()

# One More Lap accompanies the snowpig between Pippin Pond and Lantern Village.
final='G D Em C Am D7 G G'.split()
song(11,116,3,'F#',players,final)
for j,h in enumerate(final):
    line=['G.B.d-', 'A.F.A-', 'B.de.g', 'e--dcB', 'c-edcA', 'F-A.df', 'g-----','......'][j]
    bass,_,*v=voicing[h]
    t=3*j
    if j<7:
        melody(1,j,line,76)
        melody(2,j,line,64)
        note(6,t,bass,1.6,64)
        for n in v[:3]:
            note(7,t,n+12,2.93,42)
            for k in ((0,) if j==6 else (1,2)):
                note(5,t+k,n,.48,64)
    if j==6:
        for bar,n in enumerate([67,71,74,79,83,86,91]):
            note(3,t+bar*.27,n,.5,57-bar*2)
        note(9,t,54,.4,60)
write()

# The Golden Crunch. The skaters trade the waltz motif in a brisk 2/4.
# Leave the second beat of bar seven empty for two simultaneous bites.
prizes = 'G D G G/B C D7 Bm Em Am D7 G G'.split()
notes = ['G.Bd', 'f-d.', 'g-dB', 'G---', 'ce.g', 'f.ed', 'B...', 'e-dB',
         'A-ce', 'dAFD', 'G---', '....']
song(12,120,2,'F#',players,prizes,.028)
for j,h in enumerate(prizes):
    if j==11:
        break
    t=j*2
    bass,fifth,*v=voicing[h]
    melody(0 if (j//2)%2==0 else 1,j,notes[j],82,0,.83)
    melody(8,j,notes[j],51,12,.80)
    note(6,t,bass,1.0,71)
    note(5,t,v[0],.48,65)
    if j in (0,3,4,7,10):
        note(9,t,54,.3,48)
    if j==6:
        continue
    for k,n in enumerate(v[1:]):
        note(4,t+(0 if j==10 else 1)+k*.024,n+12,.9,59-k*4)
    if j==10:
        for k,n in enumerate([67,71,74,79,86,91]):
            note(3,t+.18*k,n,.4,65-3*k)
    else:
        note(9,t+1,37,.23,38)
        note(5,t+1.5,fifth+12,.3,55)
write()
for n,name in [(10,'mittens'),(11,'lap'),(12,'crunch')]:
    shutil.copyfile(f'{n}.mp3',f'../orchard/{name}.mp3')
