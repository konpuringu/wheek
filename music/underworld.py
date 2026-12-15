"""The Burrows, scores 2–5. Run alongside music.py with GeneralUser GS."""
from pathlib import Path
import shutil

core = Path('music.py').read_text().split('# Clover Creek')[0]
exec(core)

def save_as(name):
    write()
    shutil.copyfile(f'{idx}.mp3', f'../burrows/{name}.mp3')

# Honeybell Hollow • Bumblebee Waltz. A turning tune in F. The guitar
# answers the clarinet, then the little accordion takes the middle eight.
hive = [(71,94,58,39),(21,72,73,38),(45,91,42,38),(24,94,82,37),(32,95,64,22),
        (73,84,75,48),(9,65,44,58),(48,74,77,55),(12,79,39,42),(0,64,65,25)]
H = {'F': (41,48,53,57,60,65), 'E': (40,48,52,55,60,64),
     'D': (38,45,53,57,62,65), 'A': (45,52,52,57,60,64),
     'B': (34,41,53,58,62,65), 'G': (43,50,55,58,62,65),
     'C': (36,43,52,55,58,60), 'X': (45,52,55,57,61,64)}
a = 'F E D A B F G C'.split()
b = 'B F C D G A B C'.split()
c = 'D X D F B A G C'.split()
chords = a+a+b+c+a+b+a
song(6,126,3,'Bb',hive,chords,.037)
first = ['A-cAF.','G-E.CE','F-AD.F','E-C---','DFB-AG','A-c-F-','G-D.FG','E--.FG']
answer = ['A.cAFA','G-E-GA','F-Ad-c','A---.G','B-d-cB','A-FAc-','BDGB-A','G--.CE']
ribbon = ['d---cB','Acf-e-','e-d-cG','A---Fd','dGBA.G','c-A-GE','F-DB-A','G--.AG']
hum = ['D-F.A-','EC.A.E','FD.A.d','c--.AG','F-BA-G','E-A.GE','D-GABd','c-G-EG']
home = ['Acf-ec','G-E.cG','F-Ad.c','A-E---','BFd-cB','Acf-cA','G-B.AG','E-G-CE']
for j,h in enumerate(chords):
    part,z=divmod(j,8)
    t=j*3
    bass,fifth,*v=H[h]
    lead=[0,5,1,0,8,5,0][part]
    line=[first,answer,ribbon,hum,first,ribbon,home][part][z]
    melody(lead,j,line,84 if lead in (8,5) else 78,0,.94 if part in (2,5) else .79)
    if part in (1,6) or z in (0,4) and part!=3:
        melody(6,j,''.join(ch if m in (0,2) else '.' for m,ch in enumerate(line)),50,12,.71)
    note(4,t,bass,1.15 if part!=3 else 2.52,76)
    if part!=3:
        note(2,t,v[0],.61,66)
        for beat in (1,2):
            for m,n in enumerate(v[:3]):
                note(3,t+beat+m*.022,n+12,.45,61-5*(beat-1)-m)
            note(2,t+beat,v[beat]+12,.27,60-5*(beat-1))
            note(9,t+beat,37 if beat==1 else 70,.12,47)
        if z%2==0:
            note(4,t+2.5,fifth,.42,59)
        note(9,t,36,.17,49)
        if part in (1,2,5,6):
            for m in (1,3,5):
                note(9,t+m*.5,42,.13,33+m)
    else:
        for m,n in enumerate([fifth,*v,v[1]]):
            note(3,t+m*.5,n+12,.78,66-7*(m%2))
    if part in (2,3,5,6):
        for n in v[1:]:note(7,t,n+12,2.91,38 if part!=3 else 33)
    if lead!=8 and z in (1,3,6):
        for m,n in enumerate(v[1:]):note(8,t+1.5+m*.5,n+12,.42,53+5*m)
    if lead in (5,8) and z%2:
        note(0,t,v[0]+12,.68,56)
        note(0,t+1,v[1]+12,.46,52)
    if z==7 and part in (1,3,5):
        for m,n in enumerate([45,47,50]):note(9,t+1.5+m*.5,n,.21,42+m*5)
save_as('honeybell')

# Starfall Springs • Water Sky. Harp and celesta trade a four-note
# reflection over a lilting bass. The bridge turns the figure upside down.
lake=[(73,91,59,60),(8,92,73,56),(46,86,38,58),(4,81,82,50),(33,87,62,30),
      (71,86,70,49),(11,62,50,64),(48,73,70,62),(45,84,51,46),(0,60,64,26)]
H={'A':(33,40,52,57,61,64),'C':(37,44,52,56,61,64),
   'F':(42,49,54,57,61,66),'E':(40,47,52,56,59,64),
   'D':(38,45,54,57,61,62),'B':(35,42,54,57,59,62),
   'G':(44,47,52,56,59,64),'S':(40,47,54,57,59,64)}
a='A G F C D A B E'.split()
b='D E C F B D S E'.split()
c='F C D A B C D E'.split()
chords=a+a+b+c+a
song(7,98,4,'F# C# G#',lake,chords,.03)
verse=['E-ABc--B','G--.EBAG','A-c-e-cA','G-E---.C','DFABc-BA','E--.c-BA','F-A-B-cd','B---.BAG']
reflection=['E-ABc-e-','B-G-.EGB','A-cef-ec','G-B---.A','F-Ad-cBA','c-BAE--C','D-FAB-d-','e---.cBA']
chorus=['f---e-dA','B-de-B-G','E-G-Bc-e','c-A---AG','F-ABd-f-','e-d-c-AF','B-A-.EAB','G---EBAG']
invert=['e-cBA--B','G--.c-BG','d-AGF-A-','E-C--.EA','B-F-A-DB','G-E-c-BG','F-Adc-BA','G---.CDE']
last=['E-ABc-e-','B--.EBAG','A-c-efec','G-E---.C','DFABd-cA','c-BAE--C','D-FAB-d-','B-E--.EG']
for j,h in enumerate(chords):
    t=j*4
    part,z=divmod(j,8)
    bass,fifth,*v=H[h]
    line=[verse,reflection,chorus,invert,last][part][z]
    melody([0,1,0,5,0][part],j,line,[78,94,81,76,78][part],0,.93)
    if part in (0,4) and (z%2==0 or part==4):
        melody(1,j,''.join(k if m in (0,3,4) else '.' for m,k in enumerate(line)),66,12,.92)
    if part in (1,2,4) and z in (1,3,7):
        for m,n in enumerate(v[1:]):note(6,t+2.5+.5*m,n+24,.39,41+m*4)
    for m,n in enumerate([v[0],v[1],v[2],v[3],v[1],v[2],v[3],v[2]]):
        if part!=3 or m%2==0:note(2,t+m*.5,n+12,.89,58-6*(m%2))
    for m in (0,1.5,3) if part!=3 else (0,2):
        for r,n in enumerate(v[1:]):note(3,t+m+.009*r,n,.79 if part!=3 else 1.86,56-4*r)
    note(4,t,bass,1.41,69)
    note(4,t+1.5,fifth,.48,59)
    note(4,t+2.5,bass+12,.84,61)
    if part in (1,2,4):
        for n in v[:3]:note(7,t,n+12,3.92,42 if part==2 else 35)
        for m in [1,3]:note(8,t+m,v[m],.32,58)
    if part==1:
        for m in [0,2]:note(5,t+m,v[1+m],1.23,59)
    if part!=3:
        note(9,t,36,.16,48)
        note(9,t+2.5,36,.14,40)
        for m in (1,3):note(9,t+m,37,.13,49)
        for m in range(8):note(9,t+m*.5,70 if m%2 else 42,.11,39 if m%2 else 32)
    if z==7:note(9,t+3.5,81,.27,43)
save_as('starfall')

# The cartoons have their own finite scores. Keep a bar for the last
# chord to ring out, without wrapping the reverb into the opening.
exec(core.replace('for k in range(2):','for k in range(1):')
     .replace('advance(2*total)','advance(total)').replace('audio=arr[total:]','audio=arr[:total]'))

# Room for Two • the tune from the grotto, now in a slower 3/4 duet.
duet=[(71,88,55,50),(73,87,78,56),(46,82,42,58),(8,85,85,60),(42,79,58,43),
      (24,89,76,45),(9,60,42,54),(48,80,64,56),(45,80,81,45),(0,57,62,28)]
H={'D':(38,45,54,57,62,66),'F':(42,49,54,57,61,66),
   'B':(35,42,54,59,62,66),'A':(33,40,52,57,61,64),
   'G':(43,50,55,59,62,67),'E':(40,47,55,59,62,64)}
chords='D F B A G D E A G F E A D'.split()
song(8,108,3,'F# C#',duet,chords,.021)
lines=['FAd-AG','F-E-C-','D-BAFD','E---FA','B-d-AG','F-A-D-','G-B-ed','c-A---',
       'dGBe-d','c-FA-c','BGedBG','A-ce-A','d-----']
for j,h in enumerate(chords):
    t=j*3
    bass,fifth,*v=H[h]
    melody(0 if j<4 or j in (9,10) else 1,j,lines[j],78)
    if j>=8 or j in (0,4):melody(3,j,lines[j],57,12)
    note(4,t,bass,2.24,56)
    if j>=4:
        for n in v[:3]:note(7,t,n+12,2.9 if j!=12 else 1.92,41)
    if j==12:
        for m,n in enumerate([50,57,62,66,69,74,78,81,86]):note(2,t+m*.084,n,1.43,74-m)
        note(6,t+.7,86,.88,56)
        break
    for m,n in enumerate([fifth,*v,v[2]]):
        note(2,t+.5*m,n+12,.86,59-m*1.6)
    for m in (1,2):
        note(8,t+m,v[m],.26,69)
        for r,n in enumerate(v[1:]):note(5,t+m+.016*r,n,.54,63-2*r)
    if j in (3,7):
        for m,n in enumerate(v[1:]):note(3,t+1.5+m*.5,n+12,.56,64+m*4)
save_as('duet')

# Make a Wheek • two-bar brass fanfare, tiptoe break, then a
# miniature march for the parade of carrots. 22 seconds including tail.
parade=[(56,73,59,48),(71,93,72,42),(45,88,50,42),(24,88,89,42),(32,90,64,26),
        (60,70,55,53),(9,65,43,52),(48,83,73,53),(12,86,37,42),(0,72,63,26)]
H={'C':(36,43,52,55,60,64),'G':(43,50,55,59,62,67),'A':(33,40,52,57,60,64),
   'F':(41,48,53,57,60,65),'D':(38,45,53,57,62,65),'E':(40,47,52,55,59,64)}
chords='C G C G A E F G D G C C F C D G A F G G C C'.split()
song(9,120,2,'',parade,chords,.043)
lines=['EGce','d-G-','cG.E','DGAG','A-cA','GB-G','AFce','d---','f-e-','d-B-','c...','..EG',
       'A-cA','Gc-e','fdAF','GBdg','e-cA','F-Ac','d-e-','g.G.','c---','....']
for j,h in enumerate(chords):
    t=j*2
    bass,fifth,*v=H[h]
    melody(0 if j<2 or j>=18 else 1,j,lines[j],78,0,.81)
    if j<=1 or 8<=j<=10 or j>=16:melody(6,j,lines[j],58,12)
    if j==10 or j==11:
        note(2,t,v[1]+12,.34,73)
        continue
    if j==20:
        note(9,t,49,.8,56)
        note(4,t,bass,1.43,79)
        for n in v:note(7,t,n+12,1.77,48)
        for m,n in enumerate([60,64,67,72,76,79,84,88]):note(8,t+.091*m,n,1,71-m)
        note(6,t+.8,96,1.13,59)
        break
    for m in range(2):
        note(4,t+m,fifth if m else bass,.68,72)
        note(2,t+m,v[m],.29,70)
        for r,n in enumerate(v[1:]):note(3,t+m+.5+.022*r,n+12,.36,57)
        note(9,t+m,38 if m else 36,.16,49 if m else 60)
        note(9,t+m+.5,42,.14,43)
    if j<2 or j>=12:
        note(5,t,v[1],1.37,54)
        for n in v[:3]:note(7,t,n+12,1.89,38)
    if j in (3,5,7,13,15):
        for m,n in enumerate(v):note(8,t+.5*m,n+12,.32,67-4*m)
    if j==19:
        for m in range(6):note(9,t+.5+.25*m,38,.12,42+3*m)
save_as('parade')
