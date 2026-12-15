# Two short original codas using the game's instrumental palette.
from pathlib import Path
core=Path("music.py").read_text().split('# Clover Creek')[0]
exec(core.replace('for k in range(2):','for k in range(1):').replace('advance(2*total)','advance(total)').replace('audio=arr[total:]','audio=arr[:total]'))
# Two for Tea — a celesta and flute answer one another over a little harp waltz.
chords='C G A E F G G C'.split()
song(3,120,3,'',[(73,87,64,57),(8,84,43,52),(46,87,43,45),(11,78,89,43),(42,78,60,38),(71,76,54,47),(9,78,68,58),(48,84,76,56),(45,65,91,32),(0,48,67,34)],chords,.045)
H={'C':(36,48,55,60,64,67),'G':(43,48+2,55,59,62,67),'A':(45,52,57,60,64,67),'E':(40,47,55,59,64,67),'F':(41,48,57,60,64,69)}
lines=['EGc--B','A-G-D-','CEAG-E','G---EG','A-c-e-','dBGBd-','f-edB-','c-----']
for j,h in enumerate(chords):
 t=j*3;bass,fifth,*v=H[h]
 melody(0 if j<2 or j>3 else 5,j,lines[j],78,0,.94)
 if j in (0,2,4,5,6,7):melody(1,j,lines[j],58,12,.86)
 if j>=4:
  for n in v[:3]:note(7,t,n+12,2.9 if j<7 else 1.68,47)
 if j==7:
  for m,n in enumerate([48,55,60,64,67,72,76,79,84]):
   note(2,t+.073*m,n,1.72,79-m)
  note(6,t,84,.65,64)
  note(6,t+.6,96,.6,49)
  note(4,t,bass,1.5,56)
  break
 note(4,t,bass,2.78,62)
 for m,n in enumerate([fifth,v[0],v[1],v[2],v[3],v[2]]):
  note(2,t+m*.5,n+12,.84,59-(m%2)*5)
 for m in (1,2):
  note(8,t+m,v[1],.3,65)
  note(8,t+m,v[2],.3,59)
 if j in (1,3,5):
  for m in range(3):note(3,t+1.5+m*.5,v[m]+12,.39,53+4*m)
write()
# A Very Grand Wheek — a 2/4 parade with a stop for the tiniest speech.
chords='G D G C D G E C A D G G'.split()
song(4,132,2,'F#',[(56,77,56,39),(71,94,72,38),(45,96,48,37),(24,82,84,35),(32,89,62,20),(60,66,54,42),(9,70,44,52),(48,80,78,45),(12,66,88,44),(0,74,60,22)],chords,.035)
H={'G':(43,50,55,59,62,67),'D':(38,45,54,57,60,62),'E':(40,47,55,59,64,67),'C':(36,43,52,55,60,64),'A':(45,52,55,60,64,69)}
lines=['G-Bd','A-FD','G--B','ce-G','F-..','G...','B-GE','G-ce','e-cA','dBAF','G-Bd','g---']
for j,h in enumerate(chords):
 t=j*2;bass,fifth,*v=H[h]
 if j==5:
  note(2,t,67,.18,85)
  continue
 melody(1 if j<9 else 0,j,lines[j],82,0,.85)
 if j in [0,1,2,3,8,9,10,11]:
  melody(6,j,lines[j],55,12,.78)
 if j>=7 or j<3:
  for n in v[:3]:note(7,t,n+12,1.87 if j<11 else 1.1,45)
 if j in (2,7,8,10,11):
  note(5,t,v[0],.7,64);note(5,t,v[1],.7,59)
 if j==11:
  note(9,t,49,.35,50);note(4,t,43,.6,76);note(6,t,91,.4,61);break
 for m,n in enumerate([bass,fifth]):
  if j==4 and m:break
  note(4,t+m,n,.66,79)
  note(2,t+m,n+12,.39,73)
  for r,k in enumerate(v[1:]):note(3,t+m+.5+.022*r,k+12,.32,63)
  note(9,t+m,36 if not m else 38,.12,58 if not m else 49)
  note(9,t+m+.5,42,.11,49)
 if j==6 or j==7:
  for m,n in enumerate(v):note(8,t+m*.5,n+12,.37,62)
 if j==9:
  for m in range(6):note(9,t+.5+m*.25,38,.1,38+4*m)
write()
