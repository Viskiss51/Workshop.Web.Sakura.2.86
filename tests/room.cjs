const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
let cloud=null,version=0,offline=false,failOnce=false;
function client(){
  const db=new Map();
  const mock=async(url,options)=>{
    if(offline)throw new Error('offline');
    if(options.method==='PUT'){
      if(failOnce){failOnce=false;version++;cloud.extra='kept'}
      if(options.headers['if-match']!=='"'+version+'"')return new Response('',{status:412});
      cloud=JSON.parse(options.body);version++;
    }
    return new Response(JSON.stringify(cloud),{headers:{ETag:'"'+version+'"'}});
  };
  const ctx=vm.createContext({crypto,structuredClone,AbortController,setTimeout,clearTimeout,fetch:mock,navigator:{},localStorage:{getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v)},document:{querySelectorAll:()=>[]},toast:()=>{},TextEncoder,location:{origin:'https://example.org',pathname:'/sakura/'},btoa,atob,Blob});
  const source=['room','characters','qr','souvenir'].map(x=>fs.readFileSync(x+'.js','utf8')).join('\n');
  return {...vm.runInContext(source+';({Room,initialRoom,normalize,applyChange,buildChibiSVG,createDefaultCharacter,passUrl,QRCode,pdf})',ctx),db};
}
(async()=>{
  const a=client(),b=client(),A=new a.Room('TEST',()=>{}),B=new b.Room('TEST',()=>{});
  assert.throws(()=>new a.Room('ROOM/CHILD',()=>{}));
  const old=a.initialRoom();
  old.workshops={3:old.workshops[0]};old.extra='carry';old.updatedAt=2;
  cloud=JSON.parse(JSON.stringify(old));
  await Promise.all([A.sync(),B.sync()]);
  assert.equal(A.state.workshops.length,1);
  const add=(r,id)=>r.change({kind:'add',group:'memories',id,data:{note:'Birlikte 🌸'}});
  await Promise.all([add(A,'a'),add(B,'b')]);await Promise.all([A.chain,B.chain]);
  assert.equal(cloud.memories.length,2);assert.equal(cloud.extra,'carry');
  failOnce=true;await add(A,'c');await A.chain;assert.equal(cloud.extra,'kept');
  offline=true;await add(A,'d');await A.chain;assert.equal(A.pending.length,1);
  const C=new a.Room('TEST',()=>{});offline=false;await C.sync();assert.equal(cloud.memories.length,4);
  const book=(r,id)=>r.change({group:'tickets',kind:'add',id,data:{workshopId:'ws_welcome_1',seats:2},workshopRev:'v3'});
  await Promise.all([book(C,'ticket1'),book(B,'ticket2')]);await Promise.all([C.chain,B.chain]);
  assert.equal(cloud.tickets.length,1);assert.ok(C.blocked||B.blocked);
  const id=cloud.tickets[0].id;
  for(const kind of ['tear','check','check'])a.applyChange(cloud,{kind,group:'tickets',id,token:kind});
  assert.ok(cloud.tickets[0].checkedIn&&cloud.tickets[0].stubTorn);
  assert.throws(()=>a.applyChange(cloud,{group:'workshops',id:'ws_welcome_1',kind:'edit',rev:'v3',token:'next',data:{quota:1}}));
  for(let i=0;i<20;i++){
    const c=a.createDefaultCharacter('Ada','guest',i%2?'female':'male');
    c.hairColor='" onload="x';c.hairStyle=i;
    const svg=a.buildChibiSVG(c);assert.ok(!/onload|undefined|NaN/.test(svg));
  }
  const legacy=client();
  const legacyState={...old,updatedAt:1,memories:[{id:'draft',note:'Bu cihazda'}]};
  legacy.db.set('sakura_room_LEGACY',JSON.stringify(legacyState));
  const restored=new legacy.Room('LEGACY',()=>{});
  await restored.sync();
  assert.equal(legacy.db.get('sakura_room_LEGACY_legacy_1'),JSON.stringify(legacyState));
  assert.equal(restored.state.tickets.length,1);
  const t={serial:'VIP-123',secretMsg:'Birlikte 🌸',workshopTitle:'Çömlek',dateTime:'2027-02-14T12:00',location:'İstanbul',seats:2};
  const url=a.passUrl(t);
  const payload=JSON.parse(Buffer.from(url.split('=')[1],'base64url').toString());
  assert.equal(payload[5],t.secretMsg);
  const q=new a.QRCode(0,0);q.addData(url);q.make();assert.ok(q.modules.length>21);
  if(process.env.EXPORT_FIXTURE)fs.writeFileSync('fixture.json',JSON.stringify({url,modules:q.modules}));
  console.log('PASS: v3 records, two devices, conditional retry, offline replay, last seats, ticket state, quota, characters, UTF-8 QR');
})().catch(e=>{console.error(e);process.exitCode=1});
