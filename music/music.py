# Original miniature scores. Each melody cell is one quaver, a dash ties it to the next cell.
import ctypes as ct,numpy as np,random,math,wave,subprocess
lib=ct.CDLL('libfluidsynth.so.3')
vp=ct.c_void_p
def fn(s,rt,*types):
 f=getattr(lib,s);f.restype=rt;f.argtypes=types;return f
i=ct.c_int;d=ct.c_double
settings=fn('new_fluid_settings',vp)()
fn('fluid_settings_setnum',i,vp,ct.c_char_p,d)(settings,b'synth.sample-rate',44100)
fn('fluid_settings_setnum',i,vp,ct.c_char_p,d)(settings,b'synth.gain',0.55)
fn('fluid_settings_setint',i,vp,ct.c_char_p,i)(settings,b'synth.cpu-cores',1)
s=fn('new_fluid_synth',vp,vp)(settings)
sfid=fn('fluid_synth_sfload',i,vp,ct.c_char_p,i)(s,b'general.sf2',1)
assert sfid!=-1
def synth(n,*args):
 return fn('fluid_synth_'+n,i,vp,*args)
noteon=synth('noteon',i,i,i)
noteoff=synth('noteoff',i,i)
change=synth('program_change',i,i)
cc=synth('cc',i,i,i)
render=synth('write_float',i,vp,i,i,vp,i,i)
def song(number,bpm,meter,key,instruments,chords,swing=.0):
 global idx,tick,events,pitches,length,pulse,arr,sway,total,barlen
 idx=number;tick=60/bpm;barlen=meter;length=len(chords)*meter;events=[];sway=swing
 synth('system_reset')(s)
 random.seed(idx+10)
 for n,(prog,vol,pan,verb) in enumerate(instruments):
  change(s,n,prog);cc(s,n,7,vol);cc(s,n,10,pan);cc(s,n,91,verb);cc(s,n,93,8)
 pitches={k:60+w+(1 if k+'#' in key else -1 if k+'b' in key else 0) for k,w in zip('CDEFGAB',[0,2,4,5,7,9,11])}
 pitches.update({k.lower():v+12 for k,v in pitches.items()})
 total=round(length*tick*44100)
 arr=np.zeros((total*2,2),np.float32)
def note(ch,pos,no,dur,vel):
 pos=pos+sway*max(0,1-abs(pos%1-.5)*2)
 start=round((pos*tick+random.uniform(-.007,.007))*44100)
 end=round(start+dur*tick*44100)
 no=int(no)
 assert 15<=no<115
 events.extend([(start,1,ch,no,round(vel+random.uniform(-3,3))),(end,0,ch,no,0)])
def melody(ch,bar,line,vel=78,trans=0,f=.9):
 assert len(line)==barlen*2,(line,len(line))
 for j,k in enumerate(line):
  if k in '.-':continue
  n=pitches[k]+trans;u=j+1
  while u<len(line) and line[u]=='-':u+=1
  length=(u-j)*.5
  note(ch,barlen*bar+j*.5,n,max(.1,length*f-(sway if j%2 else 0)),vel+(4 if j%4==0 else -5 if j%2 else 0))
def write():
 pos=0
 def advance(n):
  if n<=pos:return
  p=arr.ctypes.data+pos*8
  render(s,n-pos,p,0,2,p,1,2)
 for k in range(2):
  for n,on,ch,no,v in sorted(events):
   n=max(0,n+k*total)
   if n>=2*total:break
   advance(n);pos=n
   if on:noteon(s,ch,no,v)
   else:noteoff(s,ch,no)
 advance(2*total)
 audio=arr[total:]
 print(idx,len(audio)/44100,np.max(np.abs(audio)),np.mean(audio**2)**.5)
 # Random timing at the splice sits under the natural tail of the preceding phrase.
 audio=audio*(.88/np.max(np.abs(audio)))
 with wave.open(f'{idx}.wav','wb') as out:
  out.setframerate(44100);out.setsampwidth(2);out.setnchannels(2);out.writeframes((audio*32767).astype('<i2').tobytes())
 subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'{idx}.wav','-af','loudnorm=I=-18.5:TP=-2.0:LRA=9','-ar','44100','-c:a','libmp3lame','-b:a','128k',f'{idx}.mp3'],check=True)
# Clover Creek — "A Pocket Full of Peas"
A='G D E B C G A D'.split()
B='C D B E A G C D'.split()
C='E B C G F C A D'.split()
chords=A*2+B+C+A
song(0,112,4,'F#',[(71,93,59,38),(73,88,73,45),(45,87,46,34),(24,89,82,37),(32,92,65,19),(12,66,86,49),(9,63,45,52),(48,71,70,54),(0,71,44,35),(0,64,56,22)],chords,.072)
harmony={'G':(43,50,55,59,62,64),'D':(38,45,54,57,60,62),'E':(40,47,52,55,59,62),'B':(35,42,54,57,59,62),'C':(36,43,52,55,59,62),'A':(33,40,52,55,57,60),'F':(41,48,53,57,60,64)}
a=['B-AGD.GA','A--.F-DA','G-B-edBG','F---.DFG','E-G-B-cB','A-G-D.BA','G-E-A-GE','F---D.EF']
a2=['G.ABD-GA','F-A-d-cA','B-GBedBG','A--.F-DB','c-B-G-cd','e-d-B-AG','A-G-E-FA','G---.GAB']
b=['c---edcB','A-d-F-A-','B--A.F-D','G-B-e-dB','c-B-AG-E','D-G.B-d-','e--d.cBG','A---.DBA']
c=['G-E-B-GE','F-D-A-FD','E-G-cBEG','D---..DD','A-G-c-A-','G-E-G-cB','A--G.E-G','F---D-EF']
for j,changeName in enumerate(chords):
 bass,fifth,*voicing=harmony[changeName];t=j*4;part=j//8;z=j%8
 line=[a,a2,b,c,a2][part][z]
 melody(0 if part in (0,3) else 1,j,line,78 if part in (0,3) else 80,0,.83 if part!=2 else .96)
 if part==4 or z in (0,4) and part in (0,1):
  melody(6,j,''.join(k if n in (0,4) else '.' for n,k in enumerate(line)),54,12)
 if part in (2,4) or z>=6:
  for n in voicing[:3]:note(7,t+.03,n+12,3.85,42 if part==2 else 36)
 if part==1 or part==4:
  for m,n in enumerate([1,3,2]):
   note(0,t+[.5,2,3.5][m],voicing[n],.31 if m!=1 else .8,52)
 if part!=3:
  for m in range(2):
   at=t+2*m
   note(4,at,bass if m==0 else fifth,.91,76-6*m)
   note(2,at,voicing[0],.73,67)
   for n in voicing[1:]:
    note(3,at+1+.014*(n-voicing[1]),n+12,.42,58)
   note(9,at,36,.22,61-8*m)
   note(9,at+1,37,.27,57)
   if z not in (0,7):note(9,at+1.5,70,.2,39)
  if z in (1,3,5,7):
   for m,n in enumerate([0,2,3]):
    note(5,t+2.5+m*.5,voicing[n]+12,.28,59+4*m)
  for m in range(8):note(9,t+m*.5,42,.13,(43 if m%2 else 31))
 else:
  note(4,t,bass,2.4,65)
  for m,n in enumerate([0,1,2,1,3,2,1,2]):
   note(8,t+m*.5,voicing[n]+12,.9,59 if m%2==0 else 50)
  note(9,t,70,.2,42);note(9,t+2,70,.2,48)
 if z==7:
  note(4,t+3,45,.4,60);note(4,t+3.5,42,.35,55)
  if part!=3:note(9,t+3.5,38,.25,48)
write()
# Maple Hollow — "The Acorn Waltz"
a='F Bb F C D G C C'.split()
b='Bb A D F Bb F G C'.split()
c='D A Bb F G D G C'.split()
chords=a+a+b+c+b+a
song(1,124,3,'Bb',[(21,85,57,38),(71,87,72,48),(45,92,40,42),(24,85,92,36),(32,88,64,22),(70,72,44,44),(11,75,82,52),(48,68,55,57),(0,82,62,45),(0,64,70,20)],chords,.018)
harmony={'F':(41,48,53,57,60,64),'Bb':(34,41,53,58,62,65),'D':(38,45,53,57,62,65),'C':(36,43,52,55,58,60),'G':(43,50,55,58,62,65),'A':(33,40,52,57,60,64)}
a=['A-c-AF','B--A.G','F-ACEF','G---.A','d-c-AF','G-B-AG','E-G-cB','G---CE']
a2=['F-GA.c','d-B-GE','F--.AF','E--.CG','A-dcAF','G-.ABG','E-GAGE','F---FG']
b=['B---AB','c-A-EG','A-d-cA','F---.A','B-A-FB','A-c-GA','B--AGF','E---CG']
c=['d-c-dA','c---A.','B-AGFG','A---..','G-B-AG','F-A-.F','D-F-GA','G---.A']
for j,name in enumerate(chords):
 bass,fifth,*v=harmony[name];t=j*3;part=j//8;z=j%8
 line=[a,a2,b,c,b,a2][part][z]
 melody([0,1,0,8,1,0][part],j,line,[71,79,72,78,80,73][part],0,.92)
 if z in (0,4) or part==3:
  melody(6,j,''.join(k if n in (0,2,4) else '.' for n,k in enumerate(line)),57,12)
 if z%2==1 and part!=3:
  for m,n in enumerate([0,1,2]):note(5,t+1.5+.5*m,v[n],.38,61)
 if part in (2,4,5):
  for n in v[:3]:note(7,t,n+12,2.89,41)
 note(4,t,bass,1.1,76)
 note(2,t+.04,v[0],.65,72)
 if z%2:note(4,t+2.5,fifth,.39,63)
 for k in (1,2):
  for r,n in enumerate(v[1:]):note(3,t+k+r*.034,n+12,.42,65 if k==1 else 55)
  if part!=3:note(2,t+k,v[k]+12,.31,58)
  note(9,t+k,37 if k==1 else 42,.27,42)
 if part!=3:
  note(9,t,36,.31,58)
  for k in [0.5,1.5,2.5]:note(9,t+k,70,.3,38)
 if z==7:note(9,t+2.5,54,.24,43)
write()
# Moonberry Lake — "Silver Whiskers"
a='C E F G A E D G'.split()
b='F G E A D E F G'.split()
chords=a+b+a+b
song(2,88,4,'',[(73,78,63,57),(11,80,57,57),(46,83,39,52),(24,75,88,48),(42,75,64,40),(0,77,66,48),(8,73,86,58),(49,78,68,60),(12,55,81,53),(0,60,70,27)],chords,.028)
harmony={'C':(36,43,52,55,59,62),'E':(40,47,52,55,59,62),'F':(41,48,53,57,60,64),'G':(43,50,55,59,62,65),'A':(33,40,52,57,60,64),'D':(38,45,53,57,60,64)}
a=['E--GD-EC','B---AG-E','A-C-E-AG','D----.DE','C---EGA-','B---G-E-','F--GA-cB','G-----DG']
b=['A---G-AB','d--cB-A-','G---E-GB','c--B.AGE','F-A-C-DF','E-G-B-d-','c--BA-GF','G-----DC']
c=['E-G-B-d-','B---.AGE','A--.c-BA','G----D-E','C-E-AG-c','B--AG-D-','F-A-cBAG','D---.EFG']
for j,name in enumerate(chords):
 bass,fifth,*v=harmony[name];t=j*4;part=j//8;z=j%8
 line=[a,b,c,b][part][z]
 melody([1,0,5,0][part],j,line,[65,69,65,68][part],12 if part==0 else 0,.97)
 if part==3 or z in (1,5):
  melody(1,j,''.join(k if n%4==0 else '.' for n,k in enumerate(line)),50,12)
 for n in v[:3]:note(7,t,n+12,3.96,40+(part%2)*5)
 note(4,t,bass,3.6,52)
 for m,n in enumerate([bass+12,v[0],v[1],v[3],v[2]+12,v[3],v[1]+12,v[2]]):note(2,t+.5*m,n,.92,55 if m%2 else 64)
 if part!=0:
  for m in range(4):
   note(9,t+m+.5,70,.3,29+5*m)
  note(9,t,36,.31,48);note(9,t+2,37,.3,44)
  for m,n in enumerate([v[0],v[2],v[1]]):note(3,t+m*1.5,n+12,.85,56)
 if z in (3,7):
  for m,n in enumerate([v[0],v[1],v[2],v[3]]):note(6,t+2.5+m*.25,n+24,.4,52)
write()
