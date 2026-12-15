'use strict';
const DB = 'https://sakura2026-b0880-default-rtdb.europe-west1.firebasedatabase.app';
const sessionKey = 'sakura_session_v3';
const categories = ['🎨 Sanat & Resim','🏺 Seramik & Kil','🍝 Mutfak & Tatlı','☕ Kahve & Kokteyl','🕯️ Mum & Parfüm','🎬 Sinema & Oyun','🎁 Özel Sürpriz'];
const uid = () => Array.from(crypto.getRandomValues(new Uint8Array(10)),n=>n.toString(16).padStart(2,'0')).join('');
const validRoom = s => typeof s==='string' && /^[A-Z0-9_-]{1,768}$/.test(s);
function read(key) {
  try { return localStorage.getItem(key) } catch { return null }
}
function save(key,value) {
  try { localStorage.setItem(key,value); return true } catch { return false }
}
function tomorrow(hour=19, minute=30) {
  const d=new Date();
  d.setDate(d.getDate()+1);
  d.setHours(hour,minute,0,0);
  return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,16);
}
function initialRoom() {
  return normalize({workshops:[{
    id:'ws_welcome_1',title:'Mum Işığında İtalyan Makarna & Tiramisu Atölyesi',
    category:categories[2],dateTime:tomorrow(20,0),duration:'2,5 saat',quota:2,
    location:'Bizim Ev Atölyesi 🏠',dressCode:'Rahat & Şık ✨',
    materials:'Taze makarna hamuru, mascarpone, espresso, önlükler',
    description:'Birlikte sıfırdan el açması makarna ve özel tiramisu hazırlıyoruz.',
    surprise:false,createdBy:'Sistem'
  }]});
}
function normalize(raw) {
  if(!raw || typeof raw!=='object' || Array.isArray(raw)) throw Error('Oda biçimi tanınmadı.');
  const result={...raw,characters:{...raw.characters},updatedAt:Number(raw.updatedAt)||0};
  for(const group of ['workshops','tickets','memories']){
    if(raw[group]!=null && typeof raw[group]!=='object') throw Error('Geçersiz kayıt listesi.');
    result[group]=Object.values(raw[group]||{}).filter(x=>x!=null);
    const ids=new Set();
    for(const x of result[group]){
      if(typeof x.id!=='string'||!x.id||ids.has(x.id)) throw Error('Geçersiz veya yinelenen kayıt.');
      ids.add(x.id);
    }
  }
  return result;
}
const booked = (s,id) => s.tickets.reduce((n,t)=>n+(t.workshopId===id?Math.max(1,Number(t.seats)||1):0),0);
const left = (s,w) => Math.max(0, Number(w.quota)-booked(s,w.id))||0;
const revision = x => x?._rev || 'v3';
const item = (s,group,id) => s[group].find(x=>x.id===id);

// Reapply individual user intentions to the latest room. Never replace a newer
// snapshot blindly. Replayed writes after a lost HTTP response are idempotent.
function applyChange(s,op) {
  const {group,id,kind,data,rev,token}=op;
  const conflict=()=>{throw Error('Kayıt başka bir cihazda değişti. Odayı yenileyip tekrar dene.')};
  if(group==='characters' || group==='song'){
    const old=group==='song'?s.song:Object.hasOwn(s.characters,id)?s.characters[id]:null;
    if(old?._rev===token)return;
    if((old?revision(old):null)!==rev)conflict();
    const value={...old,...data,_rev:token};
    if(group==='song')s.song=value;
    else s.characters[id]=value;
    return;
  }
  if(!['workshops','tickets','memories'].includes(group))throw Error('Geçersiz işlem.');
  const prev=item(s,group,id);
  if(prev?._rev===token)return;
  if(kind==='remove'){
    if(!prev)return;
    if(revision(prev)!==rev)conflict();
    s[group]=s[group].filter(x=>x.id!==id);
    return;
  }
  if(kind==='tear'||kind==='check'){
    if(!prev)conflict();
    prev.stubTorn=true;
    if(kind==='check')prev.checkedIn=true;
    prev._rev=token;
    return;
  }
  if(kind==='add'&&prev)return;
  if(kind==='edit'&&(!prev||revision(prev)!==rev))conflict();
  if(group==='tickets'){
    const w=item(s,'workshops',data.workshopId);
    if(!w||revision(w)!==op.workshopRev)conflict();
    if(!Number.isInteger(data.seats)||data.seats<1||data.seats>left(s,w))throw Error('Yeterli boş yer kalmadı.');
    Object.assign(data,{workshopTitle:w.title,category:w.category,dateTime:w.dateTime,location:w.location,dressCode:w.dressCode});
  }
  if(group==='workshops'){
    if(!Number.isInteger(data.quota)||data.quota<Math.max(1,booked(s,id))||data.quota>20)throw Error('Kontenjan mevcut rezervasyonlardan az olamaz.');
    for(const t of s.tickets)if(t.workshopId===id&&!t.checkedIn)
      Object.assign(t,{workshopTitle:data.title,category:data.category,dateTime:data.dateTime,location:data.location,dressCode:data.dressCode,_rev:token});
  }
  if(prev) Object.assign(prev,data,{_rev:token});
  else s[group].unshift({...data,id,_rev:token});
}
async function request(path,options={}){
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),6500);
  try {
    const res=await fetch(DB+path+'.json',{cache:'no-store',...options,signal:ctrl.signal});
    if(!res.ok)throw Object.assign(Error('Bulut bağlantısı kurulamadı.'),{status:res.status});
    return {data:await res.json(),tag:res.headers.get('ETag')};
  } finally { clearTimeout(timer) }
}
function connection(state){
  for(const b of document.querySelectorAll('.status')){
    b.dataset.state=state;
    b.textContent=({online:'Canlı bulut',denied:'İzin yok',offline:'Yerel mod',pending:'Eşitleniyor',error:'Çakışma'})[state];
    b.title='Bağlantıyı yenile';
  }
}
const offline=e=>connection([401,403].includes(e.status)?'denied':'offline');
class Room {
  constructor(code,refresh){
    if(!validRoom(code))throw Error('Geçersiz oda kodu.');
    this.key='sakura_room_'+code;
    this.path='/rooms/'+code;
    this.refresh=refresh;
    this.chain=Promise.resolve();
    this.seed=initialRoom();
    this.state=this.seed;
    this.restore();
  }
  preserveLegacy(){
    if(!this.legacy||!this.source)return;
    if(!save(this.key+'_legacy_'+this.state.updatedAt,this.source))throw Error('Önce profilinden bir yedek indir ve tarayıcıda yer aç.');
    this.legacy=false;
  }
  restore(){
    const source=read(this.key);
    if(source===this.source)return;
    this.pending=[];
    if(source){
      const {_outbox=[],_studioVersion,...data}=JSON.parse(source);
      this.legacy=!_studioVersion;
      this.state=normalize(data);
      this.pending=_outbox;
    }
    this.source=source;
  }
  persist(state,pending){
    const json=JSON.stringify({...state,_studioVersion:2,...(pending.length?{_outbox:pending}:{})});
    if(!save(this.key,json))throw Error('Cihazda yer yok veya depolama kapalı. Değişiklik kaydedilmedi.');
    this.legacy=false;
    this.source=json;
    this.state=state;
    this.pending=pending;
  }
  queue(fn){
    const run=()=>navigator.locks?navigator.locks.request(this.key,fn):fn();
    const result=this.chain.then(run,run);
    this.chain=result.catch(()=>{});
    return result;
  }
  change(op){
    return this.queue(async()=>{
      this.restore();
      if(this.blocked)throw Error('Önce bağlantı durumundan çakışmayı çöz.');
      op.token=uid();
      const next=structuredClone(this.state);
      applyChange(next,op);
      this.preserveLegacy();
      this.persist(next,[...this.pending,op]);
      this.refresh();
      connection('pending');
      void this.sync();
    });
  }
  sync(poll=false){
    return this.queue(async()=>{
      const before=this.source;
      this.restore();
      if(before!==this.source)this.refresh();
      if(this.blocked)return;
      try{
        if(poll&&!this.pending.length&&this.loaded){
          const {data}=await request(this.path+'/updatedAt');
          if(Number(data)===this.state.updatedAt){connection('online');return}
        }
        for(let retry=0;retry<4;retry++){
          const {data,tag}=await request(this.path, {headers:{'X-Firebase-ETag':'true'}});
          if(read(this.key)!==this.source){this.restore();continue}
          const next=data===null?structuredClone(this.state):normalize(data);
          delete next._outbox;
          const ownWrite=this.pending.length>0;
          if(ownWrite){
            if(!tag)throw Error('Sürüm bilgisi yok.');
            if(data!==null){
              try { for(const op of this.pending)applyChange(next,op) }
              catch(e){
                this.blocked=e.message;
                connection('error');
                toast(e.message);
                return;
              }
            }
            next.updatedAt=Math.max(Date.now(),next.updatedAt+1);
            try { await request(this.path,{method:'PUT',headers:{'if-match':tag,'Content-Type':'application/json'},body:JSON.stringify(next)}) }
            catch(e){if(e.status===412)continue;throw e}
          } else if(data!==null&&this.legacy&&JSON.stringify(this.state)!==JSON.stringify(next)){
            // Legacy clients didn't mark offline edits. Preserve the cache before switching.
            this.preserveLegacy();
            toast('Eski yerel kayıt yedeklendi. Profilinden indirebilirsin.');
          }
          if(read(this.key)!==this.source){this.restore();continue}
          const changed=JSON.stringify(this.state)!==JSON.stringify(next);
          this.persist(next,[]);
          this.loaded=true;
          connection('online');
          if(changed)this.refresh(!ownWrite && poll);
          return;
        }
        connection('offline');
      }catch(e){offline(e)}
    });
  }
}
