'use strict';
let user,room,tab='workshops',ticker,lastNext,lastActors='';
const modal=$('modal'),content=$('content'),view=$('view');
const tabs={workshops:'Atölyeler',tickets:'VIP biletlerim',passport:'Atölye pasaportu',memories:'Anı defteri'};
const art=['paint','clay','cake','cake','candle','couple','pass'];
const imageFor=w=>art[categories.indexOf(w.category)]||'couple';
const pic=(id,cls='')=>`<img class="pixel ${cls}" src="assets/${id}.webp" alt="">`;
const btn=(action,label,cls='')=>`<button type="button" class="${cls}" data-do="${action}">${label}</button>`;
const field=(title,name,value='',attr='')=>`<label>${title}<input name="${name}" value="${esc(value)}" ${attr}></label>`;
const area=(title,name,value='',attr='')=>`<label>${title}<textarea rows="3" name="${name}" ${attr}>${esc(value)}</textarea></label>`;
const format=x=>isNaN(+new Date(x))?'Tarih belirtilmedi':new Date(x).toLocaleString('tr-TR',{dateStyle:'long',timeStyle:'short'});
const secret=w=>w.surprise&&w.createdBy!==user.name&&!room.state.tickets.some(t=>t.workshopId===w.id);
function error(e){
  if(modal.open)modal.querySelector('.error').textContent=e.message;
  else toast(e.message);
}
function openPanel(title,html,wide=false){
  $('dialogTitle').textContent=title;
  modal.querySelector('.error').textContent='';
  modal.classList.toggle('wide',wide);
  content.innerHTML=html;
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
}
$('close').onclick=()=>modal.close();
function form(title,html,submit,handler,wide=false){
  openPanel(title,`<form class="stack">${html}<button class="primary">${submit}</button></form>`,wide);
  const f=content.querySelector('form');
  f.onsubmit=async e=>{
    e.preventDefault();
    if(f.ariaBusy==='true')return;
    const data=Object.fromEntries(new FormData(f));
    for(const [k,v] of Object.entries(data))if(typeof v==='string')data[k]=v.trim();
    f.ariaBusy='true';
    e.submitter?.setAttribute('disabled','');
    try{
      if([...f.querySelectorAll('[required]')].some(el=>!el.value.trim()))throw Error('Zorunlu alanları doldur.');
      await handler(data,f);
      if(content.contains(f))modal.close();
    }catch(ex){error(ex)}
    finally{f.ariaBusy='false';e.submitter?.removeAttribute('disabled')}
  };
  return f;
}
function fileSave(blob,name){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),60000);
}
function backup(key=room.key){
  const raw=read(key);
  fileSave(new Blob([raw||JSON.stringify(room.state)],{type:'application/json'}),'Sakura-'+user.room.slice(0,40)+'.json');
}
function resolveConflict(){
  openPanel('Kayıt çakışması',`<p>${esc(room.blocked)} Bekleyen işlemler yalnızca bu cihazda. Önce bir kopya indir. Bulut sürümüne dönersen yerel değişiklikler otomatik olarak yeniden gönderilmez.</p><button id="copyPending">Yerel kopyayı indir</button><button id="resolve" class="primary">Yerel kopyayı arşivle ve buluta dön</button>`);
  $('copyPending').onclick=()=>backup();
  $('resolve').onclick=async()=>{
    try{
      const {data}=await request(room.path);
      if(!data||room.source!==read(room.key)||!save(room.key+'_legacy_'+Date.now(),room.source))throw Error('Arşiv oluşturulamadı. Yerel kopyan korundu.');
      room.persist(normalize(data),[]);room.blocked=null;render();connection('online');modal.close();
    }catch(e){error(e)}
  };
}
function account(){
  const keys=Object.keys(localStorage).filter(k=>k.startsWith(room.key+'_legacy_')&&/^\d+$/.test(k.slice(room.key.length+8)));
  openPanel('Odam ve profilim',`<div class="row"><b>${esc(user.name)}</b>${user.role==='guest'?'Özel misafir':'Organizatör'}</div>
    <label>Oda kodu<input readonly id="invite" value="${esc(user.room)}"></label>
    <button id="copyRoom">Kodu kopyala</button>
    <p>Bu kodu bilenler ortak odayı görüntüleyip düzenleyebilir. Hassas bilgilerini paylaşma.</p>
    <button id="downloadRoom">Odayı indir (JSON)</button>
    ${keys.map((k,i)=>`<button data-backup="${i}">Arşivi indir · ${format(Number(k.split('_').pop()))}</button>`).join('')}
    <button id="logout">Çıkış yap</button>`);
  $('copyRoom').onclick=async()=>{
    try{await navigator.clipboard.writeText(user.room);$('copyRoom').textContent='Kopyalandı'}
    catch{$('invite').select();$('copyRoom').textContent='Kodu seçtim, kopyalayabilirsin'}
  };
  $('downloadRoom').onclick=()=>backup();
  content.querySelectorAll('[data-backup]').forEach(b=>b.onclick=()=>backup(keys[b.dataset.backup]));
  $('logout').onclick=async()=>{await room.chain;localStorage.removeItem(sessionKey);location.replace(location.pathname)};
}
$('account').onclick=account;
$('help').onclick=()=>openPanel('Oda nasıl çalışır?',`${pic('lake','banner')}<p>İkiniz aynı oda kodunu ve farklı adları kullanın. İki rol de atölye planlayabilir ve bilet oluşturabilir.</p><p>SAKURA2026 herkese açık örnek koddur. Kendi odanız için yeni bir kod üretin. Kodu bilen herkes kayıtları okuyabilir ve değiştirebilir. Hassas bilgi veya özel fotoğraf paylaşmayın.</p><p>Yerel modda kayıtlar bu cihazda kalır. Bağlantı kurulunca eşitleme denenir.</p>`);
$('room').oninput=()=>{$('resetRoom').hidden=$('room').value==='SAKURA2026'};
$('randomRoom').onclick=()=>{$('room').value=uid().slice(0,12).toUpperCase();$('room').oninput()};
$('resetRoom').onclick=()=>{$('room').value='SAKURA2026';$('room').oninput()};
async function health(){
  if(room)return room.blocked?resolveConflict():room.sync();
  try{await request('/_ping');if(!room)connection('online')}catch(e){if(!room)offline(e)}
}
document.querySelectorAll('.status').forEach(b=>b.onclick=health);
function navigate(){
  tab=Object.keys(tabs).find(t=>location.hash==='#'+t+'Section')||'workshops';
  document.querySelectorAll('nav a').forEach(a=>{
    if(a.hash==='#'+tab+'Section')a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  render();
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',()=>{
  if(location.hash.startsWith('#vip=')){readPass();return}
  if(room){modal.close();navigate();$('title').focus({preventScroll:true})}
});
async function enter(u){
  if(!validRoom(u.room)||typeof u.name!=='string'||!u.name.trim())throw Error('Adını ve oda kodunu kontrol et.');
  room=new Room(u.room,render);
  user=u;
  if(!save(sessionKey,JSON.stringify(u)))toast('Tarayıcı oturumu saklayamadı.');
  document.body.classList.add('inside');
  for(const id of ['login','tune','moon','cat'])$(id).hidden=true;
  for(const id of ['portal','home','account'])$(id).hidden=false;
  $('account').innerHTML=icon('person');
  $('profile').textContent='Karakterim';
  $('profile').onclick=()=>character();
  $('jukebox').onclick=music;
  navigate();
  ticker=setInterval(countdown,1000);
  const poll=()=>{if(!document.hidden)room.sync(true)};
  setInterval(poll,6500);
  document.addEventListener('visibilitychange',poll);
  window.addEventListener('online',()=>room.sync());
  window.addEventListener('storage',e=>{if(e.key===room.key)poll()});
  await room.sync();
  if(!modal.open&&!Object.values(room.state.characters).some(c=>c?.name===u.name))character();
}
$('loginForm').onsubmit=async e=>{
  e.preventDefault();
  const data=Object.fromEntries(new FormData(e.target));
  try{await enter({...data,name:data.name.trim(),room:data.room.toUpperCase()})}
  catch(ex){error(ex)}
};
function character(){
  const chars=room.state.characters;
  const base=sanitizeUserKey(user.name);
  let key=Object.keys(chars).find(k=>chars[k]?.name===user.name)||base;
  if(Object.hasOwn(chars,key)&&chars[key]?.name!==user.name)key=base+'_'+uid();
  const old=Object.hasOwn(chars,key)?chars[key]:null;
  const draft={...createDefaultCharacter(user.name,user.role,user.role==='guest'?'female':'male'),...old,name:user.name,role:user.role,id:key};
  if(draft.gender!=='female')draft.gender='male';
  const selects={headShape:['Yüz',HEAD_SHAPES],hairStyle:['Saç modeli',HAIR_STYLES],eyeStyle:['Gözler',EYE_STYLES],mouthStyle:['Gülümseme',MOUTH_STYLES],beardStyle:['Sakal ve bıyık',BEARD_STYLES]};
  const colors={skinTone:['Ten',SKIN_TONES],hairColor:['Saç rengi',HAIR_COLORS],eyeColor:['Göz rengi',EYE_COLORS]};
  const f=form('Karakterim',`<div class="studio"><div class="portrait"><div id="preview"></div><b>${esc(user.name)}</b><button type="button" id="dice"><img width="20" src="assets/dice.svg" alt="">Rastgele</button></div><div class="stack"><div class="pair"><button type="button" id="female">Kadın stili</button><button type="button" id="male">Erkek stili</button></div><div class="pair" id="closet"></div><div class="stack" id="colors"></div></div></div>`,'Kaydet ve sahneye çık',async()=>{
    await room.change({group:'characters',id:key,kind:'edit',data:{...draft,updatedAt:Date.now()},rev:old?revision(old):null});
    celebrate();
  },true);
  function preview(){$('preview').innerHTML=buildChibiSVG(draft,140,175)}
  function display(reset=false){
    const cat=CLOTHING_CATALOG[draft.gender];
    Object.assign(selects,{topId:['Üst giyim',cat.tops],bottomId:['Alt giyim',cat.bottoms],shoeId:['Ayakkabı',cat.shoes]});
    for(const g of ['female','male'])$(g).setAttribute('aria-pressed',g===draft.gender);
    $('closet').innerHTML=Object.entries(selects).map(([k,[label,options]])=>{
      if((reset&&k.endsWith('Id'))||!options.some(o=>o.id===draft[k]))draft[k]=options[0].id;
      return `<label>${label}<select name="${k}">${options.map(o=>`<option value="${o.id}" ${o.id===draft[k]?'selected':''}>${esc(o.name)}</option>`).join('')}</select></label>`;
    }).join('');
    $('colors').innerHTML=Object.entries(colors).map(([k,[label,items]])=>`<div><b>${label}</b><div class="swatches">${items.map(c=>`<button aria-label="${label} · ${esc(c.name)}" type="button" title="${esc(c.name)}" data-color="${k}" value="${c.hex}" aria-pressed="${draft[k]===c.hex}" style="background:${c.hex2?'linear-gradient(90deg,'+c.hex+' 50%,'+c.hex2+' 50%)':c.hex}"></button>`).join('')}</div></div>`).join('');
    preview();
  }
  f.onchange=e=>{const k=e.target.name;draft[k]=k.endsWith('Style')?Number(e.target.value):e.target.value;preview()};
  $('colors').onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    draft[b.dataset.color]=b.value;
    b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));preview();
  };
  for(const g of ['female','male'])$(g).onclick=()=>{if(g!==draft.gender){draft.gender=g;draft.beardStyle=0;display(true)}};
  $('dice').onclick=()=>{
    for(const [k,[,items]] of Object.entries({...selects,...colors})){
      const v=items[Math.floor(Math.random()*items.length)];
      draft[k]=v.hex||v.id;
    }
    if(draft.gender==='female')draft.beardStyle=0;
    display();
  };
  display();
}
function music(){
  const s=room.state.song;
  const ok=typeof s?.url==='string'&&/^https?:\/\//i.test(s.url);
  form('Müzik kutusu',`${pic('lake','banner')}<button type="button" id="playSong">${melody?'Melodiyi durdur':'Sakura Lo-Fi çal'}</button><h3>Bizim şarkımız</h3><p>${esc(s?.title||'İkiniz için bir şarkı seçin.')}</p>${ok?`<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">Şarkıyı aç ↗</a>`:''}${field('Şarkı adı veya bağlantı','song',s?.url||s?.title,'required maxlength="1000"')}`,'Şarkıyı kaydet',async({song})=>{
    const url=/^https?:\/\//i.test(song)?new URL(song).href:'';
    await room.change({group:'song',data:{title:url?new URL(url).hostname:song,url},rev:s?revision(s):null});
    toast('Şarkınız kaydedildi.');
  });
  $('playSong').onclick=tune;
}
const ideas=[['Birbirimizin portresi','İki küçük tuval, guaj boya, fırça'],['İkiz kahve fincanları','Kil, su, sünger'],['Çilekli pasta gecesi','Çilek, pandispanya, krema'],['Kahve tadımı','İki farklı kahve, fincanlar'],['Kokulu soya mumları','Soya mumu, iki kavanoz, fitil'],['Evde açık hava sineması','Battaniye, patlamış mısır'],['Geleceğe mektup','İki zarf, renkli kâğıtlar, kalem']];
function workshop(w,ideaIndex){
  const s=w||{quota:2,dateTime:tomorrow(),duration:'2 saat',location:'Bizim Ev Atölyesi',dressCode:'Rahat & Şık'};
  const f=form(w?'Atölyeyi düzenle':'Atölye ekle',`
    ${w?'':'<button id="idea" type="button"><img width="21" src="assets/dice.svg" alt="">Bize bir fikir ver</button>'}
    ${field('Etkinlik adı','title',s.title,'required maxlength="160"')}
    <div class="pair"><label>Kategori<select name="category">${categories.map(c=>`<option ${s.category===c?'selected':''}>${esc(c)}</option>`).join('')}</select></label>
    ${field('Tarih ve saat','dateTime',s.dateTime,'type="datetime-local" required')}</div>
    <div class="pair">${field('Süre','duration',s.duration,'required maxlength="60"')}${field('Kontenjan','quota',s.quota,'type="number" required min="1" max="20"')}</div>
    <div class="pair">${field('Mekân','location',s.location,'maxlength="180"')}${field('Kıyafet','dressCode',s.dressCode,'maxlength="120"')}</div>
    ${field('Malzemeler','materials',s.materials,'maxlength="450"')}
    ${area('Atölye notu','description',s.description,'maxlength="1600"')}
    <label class="check"><input name="surprise" type="checkbox" ${s.surprise?'checked':''}>Bilet alınana kadar sürpriz olsun</label>`,
    w?'Değişiklikleri kaydet':'Atölyeyi oluştur',async d=>{
      const data={...d,quota:Number(d.quota),surprise:!!d.surprise,createdBy:w?.createdBy||user.name,location:d.location||'Ev Atölyesi'};
      await room.change({group:'workshops',id:w?.id||'ws_'+uid(),kind:w?'edit':'add',data,rev:revision(w)});
      if(tab!=='workshops')location.hash='workshopsSection';
      celebrate();toast(w?'Atölye güncellendi.':'Yeni atölyeniz hazır!');
    },true);
  if(!w){
    let i=ideaIndex??Math.floor(Math.random()*ideas.length);
    $('idea').onclick=()=>{
      f.elements.title.value=ideas[i][0];f.elements.materials.value=ideas[i][1];
      f.elements.category.selectedIndex=i;i=(i+1)%ideas.length;
    };
    if(ideaIndex!==undefined)$('idea').onclick();
  }
}
$('friends').onclick=()=>{
  const index=Math.floor(Math.random()*ideas.length);
  const [name,materials]=ideas[index];
  celebrate();
  openPanel('Ormandan bir fikir',pic(art[index],'banner')+'<h3>'+name+'</h3><p>'+materials+'</p><button id="tryIdea" class="primary">Bu fikri planla</button><button id="anotherIdea">Bir fikir daha</button>');
  $('tryIdea').onclick=()=>workshop(null,index);
  $('anotherIdea').onclick=$('friends').onclick;
};
function book(w){
  const n=left(room.state,w);
  if(!n)return toast('Kontenjan dolu.');
  const hidden=secret(w);
  form('VIP bilet oluştur',`<h3>${hidden?'Sürpriz atölye':esc(w.title)}</h3><p>${format(w.dateTime)} · ${hidden?'Mekân bilette açıklanacak':esc(w.location)}</p>
    ${field('Kişi sayısı','seats',Math.min(2,n),`type="number" required min="1" max="${n}"`)}
    ${area('Özel istek veya not','note','','maxlength="1200"')}
    ${field('Gizli mesaj','secretMsg','Seninle her anım en güzel sanat eseri! 🌸','maxlength="180"')}
    <small>QR kodu okutan herkes mesajı görebilir.</small>`,'Ücretsiz biletimi oluştur',async d=>{
      const id='tkt_'+uid();
      const data={...d,seats:Number(d.seats),serial:'VIP-'+new Date().getFullYear()+'-'+uid().slice(0,10).toUpperCase(),workshopId:w.id,holderName:user.name,secretMsg:d.secretMsg||'Seninle her an çok özel! 🌸',stubTorn:false,checkedIn:false,createdAt:Date.now()};
      await room.change({group:'tickets',kind:'add',id,data,workshopRev:revision(w)});
      location.hash='ticketsSection';celebrate();
    });
}
async function photo(file){
  if(!file?.size)return '';
  if(file.size>12000000||!/^image\/(png|jpeg|webp|gif)$/i.test(file.type))throw Error('En fazla 12 MB boyutunda JPG, PNG, GIF veya WebP seç.');
  const src=URL.createObjectURL(file);
  try{
    const img=new Image();img.src=src;await img.decode();
    const c=document.createElement('canvas'),k=Math.min(1,960/Math.max(img.width,img.height));
    c.width=Math.max(1,Math.round(img.width*k));c.height=Math.max(1,Math.round(img.height*k));
    const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);
    return c.toDataURL('image/jpeg',.78);
  }catch{throw Error('Fotoğraf okunamadı. Başka bir dosya seç.')}
  finally{URL.revokeObjectURL(src)}
}
const validPhoto=src=>typeof src==='string'&&/^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(src);
function memory(){
  form('Anı ekle',`${field('Başlık','title','','required maxlength="160"')}
  <label>Fotoğraf (isteğe bağlı)<input type="file" name="image" accept="image/png,image/jpeg,image/webp,image/gif"></label>
  ${area('Günün notu','note','','required maxlength="5000"')}<small>Bu anı odayı kullanan herkesle paylaşılır.</small>`,'Anıyı kaydet',async d=>{
    const data={title:d.title,note:d.note,author:user.name,date:new Date().toLocaleDateString('tr-TR'),photo:await photo(d.image)};
    await room.change({group:'memories',kind:'add',id:'mem_'+uid(),data});
    celebrate();
  });
}
function workshopCard(w){
  const hidden=secret(w),n=left(room.state,w);
  return `<article>
    ${pic(hidden?'pass':imageFor(w),'cover')}
    <div class="body">
    <div class="row"><small>${hidden?'Sürpriz':esc(w.category)}</small><b>${n}/${esc(w.quota)} boş</b></div>
    <h3>${hidden?'Gizli sürpriz':esc(w.title)}</h3>
    <p>${format(w.dateTime)} · ${esc(w.duration)}</p>
    <p>${hidden?'Ayrıntılar bilette açıklanacak.':esc(w.location)}</p>
    ${hidden?'':`<details><summary>Ayrıntılar</summary><p>${esc(w.description)}</p><p><b>Kıyafet</b> · ${esc(w.dressCode)}<br><b>Malzemeler</b> · ${esc(w.materials)}<br><b>Planlayan</b> · ${esc(w.createdBy)}</p></details>`}
    <div class="actions">${n?btn('book',icon('ticket')+' Bilet al','primary'):'<b>Kontenjan dolu</b>'}
    ${hidden?'':btn('edit','Düzenle','link')+removeBtn()}</div></div></article>`;
}
function removeBtn(){return '<button data-do="remove" class="link" aria-label="Sil">'+icon('trash')+'</button>'}
function ticketCard(t){
  return `<article class="ticket">
    <div class="bar"><b>SAKURA VIP</b><small>${esc(t.serial)}</small></div>
    <div class="body"><div class="ticketInfo"><div class="stack">
    <small>${esc(t.category)}</small><h3>${esc(t.workshopTitle)}</h3>
    <b>${esc(t.holderName)} · ${esc(t.seats)} kişilik</b>
    <p>${format(t.dateTime)}<br>${esc(t.location)} · ${esc(t.dressCode)}</p>
    <p>${esc(t.note)}</p></div>
    ${btn('qr','<canvas aria-hidden="true"></canvas>QR mesajı','code')}</div>
    <div class="actions">${btn('pdf','PDF indir','link')}${btn('calendar','Takvime ekle','link')}${removeBtn()}</div></div>
    <div class="stub">${!t.stubTorn?btn('tear','✂ Koçanı yırt ve onayla','primary'):t.checkedIn?'<b>✓ Pasaporta işlendi</b>':'<span>✓ Onaylandı</span>'+btn('check','Check-in','primary')}</div>
    </article>`;
}
function memoryCard(m){
  return `<article><img class="photo" src="${validPhoto(m.photo)?m.photo:'assets/couple.webp'}" alt="${validPhoto(m.photo)?esc(m.title):''}">
    <div class="body"><small>${esc(m.date)} · ${esc(m.author)}</small><h3>${esc(m.title)}</h3><p>${esc(m.note)}</p>
    <div class="actions">${btn('pdf','Anı PDF indir','link')}${removeBtn()}</div></div></article>`;
}
function actors(){
  const chars=Object.values(room.state.characters).filter(x=>x?.name);
  const sig=JSON.stringify(chars);if(sig===lastActors)return;
  lastActors=sig;
  $('actors').innerHTML=chars.map((c,i)=>`<button class="actor" title="İpucu al" style="left:${10+(i*32)%74}%;animation-delay:-${i*3}s">${buildChibiSVG(c,80,97)}<span>${esc(c.name)}</span></button>`).join('');
  for(const b of $('actors').children)b.onclick=()=>toast(USAGE_TIPS[Math.floor(Math.random()*USAGE_TIPS.length)]);
}
function countdown(){
  if(document.hidden)return;
  const now=Date.now();
  if(lastNext&&+new Date(lastNext.dateTime)<=now){celebrate();toast('Atölye saati geldi!')}
  lastNext=room.state.tickets.filter(t=>!t.checkedIn&&+new Date(t.dateTime)>now).sort((a,b)=>new Date(a.dateTime)-new Date(b.dateTime))[0];
  const d=lastNext?Math.floor((new Date(lastNext.dateTime)-now)/1000):0;
  const timer=[Math.floor(d/86400),Math.floor(d/3600)%24,Math.floor(d/60)%60,d%60].map(n=>String(n).padStart(2,'0'));
  if(!lastNext&&$('next').dataset.welcome===user.name)return;
  $('next').dataset.welcome=lastNext?'':user.name;
  $('next').innerHTML=lastNext?`<small>Sıradaki atölye</small><h2>${esc(lastNext.workshopTitle)}</h2><b>${timer[0]} gün · ${timer.slice(1).join(':')}</b><p>${format(lastNext.dateTime)} · ${esc(lastNext.location)}</p>`:`<small>${esc(user.room)} · ${user.role==='guest'?'Özel misafir':'Organizatör'}</small><h2>Merhaba, ${esc(user.name)}!</h2><p>Birlikte ne yapalım?</p>`;
}
function render(remote=false){
  const s=room.state,add=$('create');
  $('title').textContent=tabs[tab];
  add.hidden=!['workshops','memories'].includes(tab);
  add.innerHTML=icon('plus')+(tab==='workshops'?'Atölye ekle':'Anı ekle');
  add.onclick=()=>tab==='workshops'?workshop():memory();
  actors();countdown();
  const cards=document.createDocumentFragment();
  if(tab==='passport'){
    const done=s.tickets.filter(t=>t.checkedIn);
    view.className='passport';
    view.innerHTML=`<div class="row passportHead">${pic('pass')}<h3>${done.length} damga</h3>${btn('passport','PDF indir')}</div><div class="stamps">${Array.from({length:Math.max(6,done.length)},(_,i)=>{
      const t=done[i];return t?`<button data-stamp="${i}" class="stamp">${pic(imageFor(t))}<b>${esc(t.workshopTitle)}</b><small>${format(t.dateTime)}</small></button>`:'<div class="stamp vacant"><img width="40" src="assets/sakura.svg" alt="">Boş damga</div>';
    }).join('')}</div>`;
    view.querySelector('[data-do]').onclick=()=>souvenir('passport',done).catch(error);
    view.querySelectorAll('button.stamp').forEach(b=>b.onclick=()=>qrPanel(done[b.dataset.stamp]));
  } else{
    view.className='cards '+tab;
    for(const x of s[tab]){
      const tmp=document.createElement('template');
      tmp.innerHTML=({workshops:workshopCard,tickets:ticketCard,memories:memoryCard})[tab](x);
      const card=tmp.content.firstElementChild;
      if(tab==='tickets')drawCode(card.querySelector('canvas'),x);
      for(const b of card.querySelectorAll('[data-do]'))b.onclick=()=>action(b,x).catch(error);
      cards.append(card);
    }
    if(tab==='workshops'&&s.workshops.length){
      const suggestions=[1,0,4,5,6,2,3].filter(i=>!s.workshops.some(w=>w.title===ideas[i][0]));
      for(const i of suggestions.slice(0,Math.max(0,3-s.workshops.length))){
        const card=document.createElement('article');
        card.className='idea';
        card.innerHTML=pic(art[i],'cover')+'<div class="body"><div class="row"><small>'+esc(categories[i])+'</small><b>Fikir</b></div><h3>'+ideas[i][0]+'</h3><p>'+ideas[i][1]+'</p><div class="actions"><button>'+icon('plus')+'Birlikte planla</button></div></div>';
        card.querySelector('button').onclick=()=>workshop(null,i);
        cards.append(card);
      }
    }
    view.replaceChildren(cards);
    if(!s[tab].length){
      view.innerHTML=`<div class="empty">${pic(tab==='tickets'?'pass':tab==='memories'?'couple':'paint')}<h3>${({tickets:'İlk biletini bir atölyeden al.',memories:'İlk anınızı buraya ekleyin.',workshops:'İlk atölyenizi planlayın.'})[tab]}</h3>${tab==='tickets'?'<a href="#workshopsSection">Atölyelere dön</a>':''}</div>`;
    }
  }
  if(remote){toast('Oda güncellendi.');celebrate()}
}
async function action(b,x){
  const kind=b.dataset.do,group=tab,id=x.id;
  if(kind==='edit')return workshop(x);
  if(kind==='book')return book(x);
  if(kind==='qr')return qrPanel(x);
  if(kind==='pdf')return souvenir(group,x);
  if(kind==='calendar')return calendar(x);
  if(kind==='remove'){
    const warning=group==='tickets'?'Bilet ve varsa pasaport damgası silinecek.':group==='workshops'?'Atölye silinecek. Mevcut biletler saklanacak.':'Fotoğraf ve not silinecek.';
    form('Kaydı sil',`<p>${warning}</p><b>${esc(x.title||x.workshopTitle)}</b>`,'Silmeyi onayla',()=>room.change({group,id,kind,rev:revision(x)}));
    return;
  }
  b.disabled=true;
  try{
    if(kind==='tear'&&moving())await b.parentElement.animate([{transform:'none'},{transform:'rotate(5deg) translateY(110%)',opacity:0}],360).finished;
    await room.change({group,id,kind});celebrate();
    toast(kind==='tear'?'Biletin onaylandı!':'Pasaportuna bir damga eklendi!');
  }finally{b.disabled=false}
}
window.addEventListener('DOMContentLoaded',async()=>{
  if(location.hash.startsWith('#vip=')){readPass();return}
  try{
    const saved=JSON.parse(read(sessionKey));
    if(saved){await enter(saved);return}
  }catch{toast('Kayıtlı oturum açılamadı. Eski veriler korundu.')}
  health();
});
