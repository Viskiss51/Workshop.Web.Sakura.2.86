'use strict';
const $=id=>document.getElementById(id);
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const icons={
 person:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2q0-4 8-4t8 4v2',
 key:'M12 9a5 5 0 1 1 3 4l-8 8H3v-4l2-2h3v-3zM17 7h.1',
 arrow:'M4 12h16m-7-7 7 7-7 7',reset:'M4 10a8 8 0 1 1 1 7M4 4v6h6',
 close:'M6 6l12 12M6 18 18 6',info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 8v.1M12 12v4',
 sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q6 7 0 14',
 mute:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6',
 play:'M7 4v16l13-8z',pause:'M7 5v14m10 0V5',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 moon:'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z',
 home:'M2 11l10-8 10 8M5 10v11h5v-7h4v7h5V10',
 ticket:'M3 5h18v5q-4 2 0 4v5H3v-5q4-2 0-4zM15 8v1m0 3v1m0 3v1',
 book:'M5 3h14v18H5q-3 0 0-4h14M4 18V5l1-2M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 photo:'M3 4h18v16H3zM3 17l6-6 5 5 3-3 4 4M16 9h.2',
 trash:'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4 0v-7',
 edit:'M3 21l1-6L16 3l5 5L9 20zM14 5l5 5',
 plus:'M12 4v16M4 12h16'
};
function icon(n){
  return '<svg aria-hidden="true" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="'+icons[n]+'"/></svg>';
}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
let toastTimer;
function toast(msg){
  $('toast').textContent=msg;
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>$('toast').textContent='',4500);
}
const prefersQuiet=matchMedia('(prefers-reduced-motion: reduce)');
let quiet=read('sakura_motion')==='off', sfx=read('sakura_sfx_enabled')!=='false';
const moving=()=>!quiet&&!prefersQuiet.matches;
function control(id,label,html,pressed){
  const el=$(id);
  el.innerHTML=html;
  el.setAttribute('aria-label',label);
  el.title=label;
  if(pressed!==undefined)el.setAttribute('aria-pressed',pressed);
}
function motion(){
  document.body.classList.toggle('paused',!moving());
  control('motion',moving()?'Hareketi duraklat':'Hareketi başlat',icon(moving()?'pause':'play'),moving());
  $('motion').hidden=prefersQuiet.matches;
  if(!moving())$('landscape').style.transform='none';
  else $('landscape').style.transform='';
}
$('motion').onclick=()=>{quiet=!quiet;save('sakura_motion',quiet?'off':'on');motion()};
prefersQuiet.addEventListener('change',motion);
motion();
const themes={auto:'Otomatik',day:'Gündüz',twilight:'Gün batımı',night:'Gece'};
let skyMode=read('sakura_sky_mode');
if(!Object.hasOwn(themes,skyMode))skyMode='auto';
function sky(){
  const hr=new Date().getHours();
  const mode=skyMode==='auto'?(hr<6||hr>=20?'night':hr>=17||hr<8?'twilight':'day'):skyMode;
  document.body.dataset.sky=mode;
  document.body.style.setProperty('--shade',({night:'#8877b7',twilight:'#ffc2b3',day:'transparent'})[mode]);
  const moon=getAstronomicalMoonData();
  $('moon').textContent=moon.icon+' '+moon.name+' · %'+moon.illumination;
  $('sky').title=themes[skyMode]+' · '+$('moon').textContent;
  control('sky','Gökyüzü • '+themes[skyMode],icon(mode==='night'?'moon':'sun')+themes[skyMode]);
}
$('sky').onclick=()=>{
  const all=Object.keys(themes);
  skyMode=all[(all.indexOf(skyMode)+1)%all.length];
  save('sakura_sky_mode',skyMode);sky();
};
sky();setInterval(sky,60000);
function scatter(id,count){
  for(let i=0;i<count;i++){
    const p=document.createElement('i');
    p.style.left=Math.random()*(id==='stars'?98:116)+'%';
    if(id==='stars')p.style.top=Math.random()*74+'%';
    p.style.animationDuration=(id==='stars'?2+Math.random()*3:10+Math.random()*11)+'s';
    p.style.animationDelay=-Math.random()*22+'s';
    p.style.width=6+Math.random()*10+'px';
    $(id).append(p);
  }
}
scatter('stars',18);scatter('petals',innerWidth<800?15:29);
let frame;
document.addEventListener('pointermove',e=>{
  if(!moving()||frame||e.pointerType!=='mouse')return;
  frame=requestAnimationFrame(()=>{
    frame=0;
    $('landscape').style.setProperty('--x',(0.5-e.clientX/innerWidth)*10+'px');
    $('landscape').style.setProperty('--y',(0.5-e.clientY/innerHeight)*7+'px');
  });
});
function celebrate(){
  if(!moving())return;
  document.querySelectorAll('.actor svg').forEach(a=>a.animate([{translate:'0 0'},{translate:'0 -26px'},{translate:'0 0'}],460));
  for(let i=0;i<36;i++){
    const p=document.createElement('i');
    p.className='confetti';p.style.background=['#ff86b0','#fff2c1','#e9b0ff'][i%3];
    document.body.append(p);
    const x=Math.random()*90-45,y=-Math.random()*42;
    p.animate([{transform:'translate(0,0)'},{transform:'translate('+x*.65+'vw,'+y+'vh) rotate(280deg)',offset:.42},{transform:'translate('+x+'vw,55vh) rotate(720deg)',opacity:0}],1050+Math.random()*600).onfinish=()=>p.remove();
  }
}
let pats=0;
$('cat').onclick=()=>{celebrate();toast(['Mır mır…','Bir kez daha?','Pati’nin randevu fikri • Birbirinizin portresini gözlerinizi kapatıp çizin!'][pats++%3])};
let audio,melody;
function tone(hz,seconds=.075,volume=.045){
  try{
    audio??=new (window.AudioContext||window.webkitAudioContext)();
    if(audio.state==='suspended')audio.resume();
    const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;
    o.frequency.value=hz;g.gain.setValueAtTime(volume,t);
    g.gain.exponentialRampToValueAtTime(.0001,t+seconds);
    o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+seconds);
    return true;
  }catch{return false}
}
function sound(){control('sound',sfx?'Ses efektlerini kapat':'Ses efektlerini aç',icon(sfx?'sound':'mute'),sfx)}
sound();
$('sound').onclick=()=>{sfx=!sfx;save('sakura_sfx_enabled',String(sfx));sound()};
document.addEventListener('click',e=>{if(sfx&&e.target.closest('button,a'))tone(580)});
function tune(){
  if(melody){clearInterval(melody);melody=null}
  else{
    const notes=[523,587,659,784,880,1046,880,659,523,659,784,659,587,523,440,392];
    let i=0;
    function note(){
      if(i%4===0)tone([131,110,87,98][i/4],2.9,.04);
      const result=tone(notes[i],1.6,.065);
      i=(i+1)%notes.length;
      return result;
    }
    if(!note())return toast('Bu tarayıcıda ses kullanılamıyor.');
    melody=setInterval(note,630);
  }
  control('tune',melody?'Melodiyi durdur':'Sakura Lo-Fi çal','<img src="assets/note.svg" alt="">Sakura Lo-Fi '+icon(melody?'pause':'play'),!!melody);
  if($('playSong'))$('playSong').textContent=melody?'Melodiyi durdur':'Sakura Lo-Fi çal';
}
$('tune').onclick=tune;
