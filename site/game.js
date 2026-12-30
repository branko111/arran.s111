const g=c.getContext('2d'),img=n=>Object.assign(new Image,{src:n+'.png'});
const hero=img('hero'),cheer=img('cheer'),face=img('face');
const spots=[[110,150,'Old Parish Church'],[300,200,'Bakery'],[480,140,'Chambers'],[670,190,'Toy shop'],[850,130,'Hydro Hotel'],[140,370,'Neidpath Castle'],[370,360,'Mercat Cross'],[600,370,'Library'],[830,360,'School'],[760,590,'Victoria Park']];
const icons=['⛪','🥐','🏛️','🧸','🏨','🏰','✝️','📚','🏫','🌳'];
let w,mem,ptr,s,mode='title',keys=0,last=0,time=0,ac,hiss,msg='',msgT=0;
const map={ArrowLeft:1,KeyA:1,ArrowRight:2,KeyD:2,ArrowUp:4,KeyW:4,ArrowDown:8,KeyS:8,Space:16};

function tone(f,d,type='square',vol=.08,at=0,f2=f){const t=ac.currentTime+at,o=ac.createOscillator(),a=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.linearRampToValueAtTime(f2,t+d);a.gain.setValueAtTime(vol,t);a.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(a).connect(ac.destination);o.start(t);o.stop(t+d)}
function sound(){ac=new AudioContext;const b=ac.createBuffer(1,ac.sampleRate,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
const n=ac.createBufferSource(),f=ac.createBiquadFilter();hiss=ac.createGain();n.buffer=b;n.loop=true;f.type='bandpass';f.frequency.value=1800;hiss.gain.value=0;n.connect(f).connect(hiss).connect(ac.destination);n.start()}
const siren=()=>[0,1,2].forEach(i=>{tone(660,.35,'triangle',.12,i*.7);tone(880,.35,'triangle',.12,i*.7+.35)});
function say(t){msg=t;msgT=3;if(window.speechSynthesis){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';speechSynthesis.speak(u)}}

function reset(){s=new Float32Array(mem.buffer,ptr,64);s.fill(0);s.set([480,270,1]);s[5]=40;s[6]=90;spots.forEach((p,i)=>s.set([p[0],p[1]],32+i*2))}
addEventListener('keydown',e=>{if(map[e.code]||e.code=='KeyH'||e.code=='KeyR')e.preventDefault();if(!w)return;
 if(mode=='title'&&(e.code=='Space'||e.code=='Enter')){if(!ac)sound();reset();mode='play';siren();say('Put out the fires, Arran!');return}
 if(e.code=='KeyH'&&ac&&!e.repeat)siren();if(e.code=='KeyR'){mode='title';if(hiss)hiss.gain.value=0}
 keys|=map[e.code]||0});
addEventListener('keyup',e=>keys&=~(map[e.code]||0));addEventListener('blur',()=>keys=0);

function text(t,x,y,size,col='#fff'){g.font=`900 ${size}px "Comic Sans MS","Chalkboard SE",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=size/6;g.strokeStyle='#14305f';g.strokeText(t,x,y);g.fillStyle=col;g.fillText(t,x,y)}
function box(x,y,a,b,col){g.fillStyle=col;g.beginPath();g.roundRect(x,y,a,b,8);g.fill()}
function emoji(e,x,y,n){g.font=n+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#000';g.fillText(e,x,y)}
const pic=(i,x,y,h)=>{if(i.width)g.drawImage(i,x-h*i.width/i.height/2,y,h*i.width/i.height,h)};
function town(){box(0,0,960,640,'#7cc557');for(let x=30;x<960;x+=95)emoji('🌲',x,62,40);
 g.fillStyle='#777b85';g.fillRect(0,245,960,60);g.fillRect(450,245,60,395);
 g.fillStyle='#3d9be0';g.fillRect(0,470,960,70);g.fillStyle='#b9a58a';g.fillRect(440,462,80,86);
 text('High Street',230,275,22);text('River Tweed',220,505,24);text('Tweed Bridge',580,505,18);
 spots.forEach(([x,y,n],i)=>{box(x-45,y-30,90,62,i%2?'#e8c9a0':'#d9d4cc');box(x-50,y-44,100,20,'#9c4a3c');emoji(icons[i],x,y,38);text(n,x,y+44,15)})}
function truck(x,y,d){g.save();g.translate(x,y);g.scale(d,1);box(-48,-18,68,34,'#e0202a');box(18,-30,32,46,'#e0202a');box(23,-26,23,22,'#bfe6ff');pic(face,34,-27,24);
 box(-44,-27,56,6,'#ddd');for(let i=-40;i<10;i+=10)box(i,-27,3,10,'#ddd');for(const i of[-28,30]){g.fillStyle='#222';g.beginPath();g.arc(i,18,12,0,7);g.fill();g.fillStyle='#ccc';g.beginPath();g.arc(i,18,5,0,7);g.fill()}
 box(28,-38,12,8,Math.sin(time*12)>0?'#2a7bff':'#bfe6ff');g.restore()}
function frame(now){const dt=Math.min((now-last)/1000,.05);last=now;time+=dt;msgT-=dt;town();
 if(mode=='title'){box(120,40,720,560,'#c81f27ee');text('Arran the Firefighter',480,100,52,'#ffd23f');pic(hero,250,150,390);
  text('Drive: arrow keys',590,230,30);text('Water: hold space',590,290,30);text('Siren: H',590,350,30);text('Start again: R',590,410,24);text('Press SPACE to start!',560,520,36,'#ffd23f')}
 else{const ev=w.step(ptr,64,dt,keys);s=new Float32Array(mem.buffer,ptr,64);
  if(ev&1){tone(300,.5,'sawtooth',.07,0,80);[0,1,2,3].forEach(i=>tone(700+i%2*200,.09,'square',.05,.4+i*.11));say('Fire at the '+spots.find((p,i)=>s[16+i]>1.45)?.[2]+'!')}
  if(ev&2){[523,659,784].forEach((f,i)=>tone(f,.2,'triangle',.15,i*.1));say('Well done Arran!')}
  if(ev&4){mode='won';[523,523,523,659,784,659,784,1047].forEach((f,i)=>tone(f,.3,'square',.09,i*.18));for(let i=0;i<40;i++)tone(300+Math.random()*500,.8,'sawtooth',.012,1+Math.random()*2,500+Math.random()*600);say('Hooray for Arran! Peebles is safe!')}
  hiss.gain.value=ev&8&&mode=='play'?.12:0;
  spots.forEach(([x,y],i)=>{const f=s[16+i];if(f>0){for(let j=-1;j<2;j++)emoji('🔥',x+j*26,y-24+Math.sin(time*10+j)*4,24+f*18)}});
  if(ev&8){const t=s[11],tx=t<0?s[0]+s[2]*110:spots[t][0],ty=t<0?s[1]:spots[t][1];for(let i=0;i<22;i++){const p=(i/22+time*2)%1;emoji('💧',s[0]+(tx-s[0])*p,s[1]-25+(ty-s[1]+25)*p-Math.sin(p*3.14)*45,15)}}
  truck(s[0],s[1],s[2]);
  const done=s[4]>=10;emoji(mode=='won'?'😢':'😈',s[5],s[6],40);text(mode=='won'?'Sorry! I give up.':done?'Oh no, no more matches!':'Hee hee!',Math.max(110,s[5]),s[6]-34,15);
  text('⭐ '+s[3],90,28,34,'#ffd23f');text(`Fires lit: ${s[4]} of 10`,810,28,24);if(msgT>0)text(msg,480,28,24);
  if(mode=='won'){box(0,0,960,640,'#0a1e4a99');for(let i=0;i<60;i++)emoji(['🎉','🎈','⭐'][i%3],i*167%960,(i*97+time*120)%640,30);
   pic(cheer,480,120,380);text('Hooray Arran!',480,80,64,'#ffd23f');for(let i=0;i<11;i++)emoji(['🙌','👏','🥳'][i%3],60+i*84,540+Math.sin(time*8+i)*14,56);text(`${s[3]} points. Press R to play again`,480,605,30)}}
 requestAnimationFrame(frame)}
WebAssembly.instantiateStreaming(fetch('game.wasm'),{}).then(({instance})=>{w=instance.exports;mem=w.memory;w.__wasm_call_ctors?.();ptr=w.blood_alloc(256,16)>>>0;requestAnimationFrame(frame)});
