// The scores are rendered in stereo. Load just the current arrangement into the audio graph.
const tunes=['A Pocket Full of Peas','The Acorn Waltz','Silver Whiskers','Two for Tea','A Very Grand Wheek'];
const sources=['@@SONG0','@@SONG1','@@SONG2','@@SONG3','@@SONG4'];
let mixer=null,bgm,fxBus,noiseData,songNow=-1,record=null,started=false;
function currentSong(){return film?.which>2?film.which:theme}
