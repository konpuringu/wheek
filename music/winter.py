"""Lantern Village, Aurora Ridge and the orchard finale. Run from music/."""
from pathlib import Path
import shutil

exec(Path('music.py').read_text().split('# Clover Creek')[0])

# The Cider Bell. A 6/8 village dance in D. The two offbeats in each group
# are played by different instruments. A distant bell answers the accordion.
village = [(21,75,53,38), (71,91,76,42), (73,85,60,52), (8,74,42,60),
           (45,84,82,35), (24,76,43,32), (32,80,65,26), (48,58,60,50),
           (9,56,82,58), (0,65,60,40)]
# bass, alternate bass, and close voicing
triads = {
 'D': (38,45,54,57,62), 'A': (33,40,52,57,61), 'Bm': (35,42,54,59,62),
 'G': (43,38,55,59,62), 'Em': (40,47,55,59,64), 'D/F': (42,45,54,57,62),
 'A7': (33,40,55,57,61), 'F#m': (42,37,54,57,61), 'E7': (40,47,56,59,62)
}
verse = 'D A Bm F#m G D/F Em A7'
middle = 'G D/F Em Bm G D E7 A'
lanes = 'Bm F#m G D Em Bm Em A7'
tag = 'G D/F Em A7 D Bm Em A7'
a = ['F.A.d-', 'c-BA.E', 'F.B.d-', 'c---.A', 'B.AG.B', 'A-FDFA', 'G-B.AG', 'E--.DE']
a2 = ['F.A.d-', 'c-BA.E', 'F.B.de', 'f--.ec', 'd-BGAB', 'A.d.FA', 'B-AGEG', 'A--.AB']
b = ['B--.dB', 'A--.FA', 'G-AB.e', 'd--.dA', 'B-G.dB', 'A-F.DF', 'E-FE.B', 'c---.A']
b2 = ['B.d.ge', 'f--d-A', 'B.e.g-', 'f--.dB', 'G.A.Bd', 'F.A.d-', 'e-FE.B', 'A---.A']
c = ['B.F.Bd', 'c-A.F-', 'B.G.Bd', 'A-F.D-', 'E.G.Be', 'd-BA.F', 'G-B.A-', 'E--.DE']
finish = ['B.d.ge', 'f-dA.F', 'G.B.ed', 'c--.BA', 'F.Ad-A', 'B--.dB', 'e-BG.B', 'A--.DE']
harmony = ' '.join([verse,verse,middle,middle,lanes,verse,tag]).split()
song(13,122,3,'F# C#',village,harmony,.012)
for j,h in enumerate(harmony):
    part,bar=divmod(j,8)
    t=j*3
    bass,alt,*v=triads[h]
    line=[a,a2,b,b2,c,a,finish][part][bar]
    lead=[0,1,2,1,3,0,2][part]
    melody(lead,j,line,77 if lead else 69,0,.86 if part!=2 else .96)
    if part in (1,5,6) and bar%2==0:
        melody(3,j,line,41,12,.71)
    if part in (2,3,6):
        for k,n in enumerate(v):
            note(7,t+.017*k,n+12,2.91,40)
    if part==4:
        # One quiet lane between rows of lanterns.
        note(6,t,bass,2.34,56)
        for k,x in enumerate([0,1,2,1,0,1]):
            note(5,t+.5*k,v[x]+12,.65,59-6*(k%2))
        if bar%2:
            note(1,t+.5,v[0]+12,1.94,49)
        continue
    for group in range(2):
        now=t+1.5*group
        note(6,now,alt if group else bass,.83,70-9*group)
        note(4,now,v[0],.41,59)
        note(5,now+.5,v[1]+12,.38,61)
        note(5,now+.508,v[0]+12,.38,48)
        note(4,now+1,v[2]+12,.28,50)
        if part in (1,3,5,6):
            note(9,now,36 if not group else 37,.27,45)
            note(9,now+1,70,.14,39)
        else:
            note(9,now,70,.18,38)
    if bar in (1,3,7):
        for k,x in enumerate([0,1,2]):
            note(3,t+1.5+.5*k,v[x]+12,.38,57-k*3)
    if bar in (0,4):
        note(8,t,v[2]+24,.74,55)
write()

# A Pocket of Sky. E-flat major, with the first eight bars in C minor.
# Staggered harp notes travel from left to right underneath the flute.
ridge = [(73,88,59,65), (71,82,77,62), (8,80,45,68), (46,78,43,65),
         (46,69,88,66), (48,65,54,67), (32,72,63,40), (10,61,79,74),
         (45,75,78,49), (0,56,65,53)]
sky = {
 'Cm':(36,43,55,60,63,67), 'Ab':(32,39,56,60,63,67),
 'Eb':(39,46,55,58,63,67), 'Bb':(34,41,53,58,62,65),
 'Fm':(41,48,56,60,65,68), 'Gm':(43,38,55,58,62,67),
 'Eb/G':(43,46,55,58,63,67), 'Bb/D':(38,41,53,58,62,65)
}
dusk = 'Cm Ab Eb Bb Cm Gm Ab Bb'
shine = 'Eb Bb/D Cm Ab Fm Eb/G Ab Bb'
bridge = 'Ab Eb/G Fm Cm Ab Eb Bb Cm'
returning = 'Eb Bb/D Cm Gm Ab Eb/G Fm Bb'
harmony = ' '.join([dusk,shine,bridge,shine,returning]).split()
a = ['G--.c-de','c---.BAG','B--.G-EB','F---.DFB','G--.c-de','d---.BGF','A--B.c-G','F---.DFB']
b = ['G-B.e---','d---B-FG','G-c.ge-d','c---.BGA','F-A.c-BA','G--.B-e-','c-B.A-GE','F---.DFB']
c = ['c--B.AGc','B---.GEG','A--G.FAc','G---.EGF','A--B.c-e','B---G-EB','F-B.d-cB','G---.GBd']
duet = ['e---B-Ge','d--c.BFG','G-c.g-ed','c---.BGA','F-A.c-f-','e---.dBG','A-B.c-AG','F---.DFB']
tag = ['G-B.e---','d---.BFG','G--.c-eg','d---.BGF','A--B.c-G','B---.GEG','A-c.A-GF','B---.DFB']
song(14,102,4,'Bb Eb Ab',ridge,harmony,.006)
for j,h in enumerate(harmony):
    part,bar=divmod(j,8)
    t=j*4
    bass,fifth,*v=sky[h]
    line=[a,b,c,duet,tag][part][bar]
    lead=[2,0,1,0,2][part]
    melody(lead,j,line,80,0,.94)
    if part==3:
        melody(2,j,b[bar],49,0,.84)
    if bar%2==0:
        melody(7,j,line[0]+'.......',46,12,.77)
    for k,x in enumerate([0,1,2,3,2,1,3,2]):
        note(4 if k in (2,3,6) else 3,t+k*.5,v[x]+(12 if k in (3,6) else 0),.81,54-(k%2)*6)
    note(6,t,bass,2.52,64)
    if bar%2 or part in (1,3):
        note(6,t+3,fifth,.73,52)
    if part!=2:
        for k,n in enumerate(v[:3]):
            note(5,t+.042*k,n+12,3.95,34 if not part else 42)
    if part in (1,3):
        for k in (1,3):
            note(8,t+k,v[1],.4,61)
            note(8,t+k,v[2],.4,57)
            note(9,t+k,70,.23,33)
        note(9,t,36,.35,41)
    if bar%2 and part in (0,2,4):
        for k,x in enumerate([2,1,0]):
            note(0,t+2.5+.5*k,v[x]+12,.42,49-k*3)
write()

# Half for You. A duet over the opening waltz for the last carrot.
home = 'G D Em Bm C G Am D G G'.split()
chords = {'G':(43,55,59,62),'D':(38,54,57,62),'Em':(40,55,59,64),
          'Bm':(35,54,59,62),'C':(36,55,60,64),'Am':(33,57,60,64)}
song(15,112,3,'F#',ridge,home)
for j,h in enumerate(home[:-1]):
    bass,*v=chords[h]
    t=j*3
    line=['G.B.d-', 'c-B-A-', 'G.B.e-', 'd---.B', 'c-edcB', 'B-AGD-', 'E-A.ce','d-A.F-', 'G-----'][j]
    melody(1 if j<4 else 0,j,line,76)
    melody(2,j,line,60,0,.87)
    note(6,t,bass,1.85,67)
    for k,n in enumerate(v):
        note(5,t+k*.025,n+12,2.91,46)
        if j<8:
            note(8,t+1,n,.42,60)
            note(3,t+2+k*.25,n+12,.5,58)
    if j==8:
        for k,n in enumerate([55,59,62,67,71,74,79,83,86]):
            note(4,t+.19*k,n,1.1,69-k*2)
            note(7,t+.19*k,n,.7,50-k*2)
write()

for n,name in [(13,'bell'),(14,'sky'),(15,'half')]:
    shutil.copyfile(f'{n}.mp3',f'../orchard/{name}.mp3')
