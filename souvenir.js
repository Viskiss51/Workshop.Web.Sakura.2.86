'use strict';
// Only a portable greeting goes in the URL fragment. No room ID or access token.
function passUrl(t){
  const base=location.origin+location.pathname+'#vip=';
  const payload=[t.serial,t.workshopTitle,t.dateTime,t.location,t.seats,t.secretMsg].map(v=>String(v??''));
  const encode=()=>base+btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(payload)))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
  if(payload.some(s=>s.length>2000)||encode().length>2100){
    payload[1]=payload[1].slice(0,60);payload[3]='';payload[5]=payload[5].slice(0,200);
    for(let i=0;i<5;i++)payload[i]=payload[i].slice(0,60);
  }
  // Leave headroom below the encoder's version 40/M limit for escaped Unicode.
  if(encode().length>2250){
    payload[1]='Sakura';payload[3]='';
    payload[0]=payload[0].slice(0,24);
    payload[2]=payload[2].slice(0,20);
    payload[4]=payload[4].slice(0,2);
    while(encode().length>2250)payload[5]=payload[5].slice(0,-10);
  }
  return encode();
}
function drawCode(c,t){
  const q=new QRCode(0,0);
  q.addData(passUrl(t));q.make();
  const size=q.getModuleCount(),step=5;
  c.width=c.height=(size+8)*step;
  const ctx=c.getContext('2d');
  ctx.fillStyle='#ffffff';ctx.fillRect(0,0,c.width,c.height);
  ctx.fillStyle='#251222';
  q.modules.forEach((row,y)=>row.forEach((on,x)=>{if(on)ctx.fillRect((x+4)*step,(y+4)*step,step,step)}));
}
function qrPanel(t,scanned=false){
  openPanel('VIP bilet · Gizli mesaj',`
    <h3>${esc(t.workshopTitle)}</h3><b>${esc(t.serial)}</b><p>${format(t.dateTime)} · ${esc(t.location)} · ${esc(t.seats)} kişilik</p>
    ${scanned?'':'<canvas id="largeQR" aria-label="Mesaj bağlantısı"></canvas>'}
    <p>“${esc(t.secretMsg)}”</p>${scanned?'<small>Bu hatıra otomatik giriş veya bilet doğrulaması yapmaz.</small>':''}`);
  if(!scanned)drawCode($('largeQR'),t);
}
function readPass(){
  const hash=location.hash.slice(5);
  history.replaceState(null,'',location.pathname);
  try{
    if(hash.length>3200)throw Error();
    const data=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(hash.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))));
    if(!Array.isArray(data)||data.length!==6)throw Error();
    // Older or externally encoded invitations can use a JSON number for seats.
    if(Number.isInteger(data[4]))data[4]=String(data[4]);
    if(data.some(x=>typeof x!=='string')||!/^(?:[1-9]|1[0-9]|20)$/.test(data[4]))throw Error();
    const [serial,workshopTitle,dateTime,locationText,seats,secretMsg]=data;
    qrPanel({serial,workshopTitle,dateTime,location:locationText,seats,secretMsg},true);
  }catch{openPanel('Bilet okunamadı','<p>QR kodu tekrar okut.</p>')}
  modal.addEventListener('close',()=>location.reload(),{once:true});
}
function calendar(t){
  const stamp=d=>d.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
  const start=new Date(t.dateTime);
  const dur=item(room.state,'workshops',t.workshopId)?.duration||'2 saat';
  const minutes=(parseFloat(String(dur).replace(',','.'))||2)*(/dk|dakika/i.test(dur)?1:60);
  const quote=s=>String(s).replace(/\\/g,'\\\\').replace(/\r\n?|\n/g,'\\n').replace(/[,;]/g,c=>'\\'+c);
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Sakura//Workshop//TR','BEGIN:VEVENT','UID:'+quote(t.id)+'@sakura','DTSTAMP:'+stamp(new Date()),'DTSTART:'+stamp(start),'DTEND:'+stamp(new Date(+start+minutes*60000)),'SUMMARY:'+quote(t.workshopTitle),'LOCATION:'+quote(t.location),'END:VEVENT','END:VCALENDAR',''];
  fileSave(new Blob([lines.join('\r\n')],{type:'text/calendar;charset=utf-8'}),'Sakura.ics');
}

// Independent A5 pages with explicit byte offsets. The canvas draws only the
// keepsake, so controls and browser layout never enter a download.
function pdf(pages){
  const chunks=[],offsets=[0];
  let bytes=0;
  function put(v){
    const b=typeof v==='string'?new TextEncoder().encode(v):v;
    chunks.push(b);bytes+=b.length;
  }
  function obj(id,s){offsets[id]=bytes;put(id+' 0 obj\n'+s)}
  put('%PDF-1.4\n');
  obj(1,'<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  obj(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+3*i)+' 0 R').join(' ')+'] >>\nendobj\n');
  pages.forEach((data,i)=>{
    const id=3+i*3,ops='q 420 0 0 595 0 0 cm /Photo Do Q\n';
    obj(id,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 420 595] /Resources << /XObject << /Photo ${id+1} 0 R >> >> /Contents ${id+2} 0 R >>\nendobj\n`);
    obj(id+1,`<< /Type /XObject /Subtype /Image /Width 1260 /Height 1785 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${data.length} >>\nstream\n`);
    put(data);put('\nendstream\nendobj\n');
    obj(id+2,`<< /Length ${ops.length} >>\nstream\n${ops}endstream\nendobj\n`);
  });
  const xref=bytes;
  put('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
  offsets.slice(1).forEach(n=>put(String(n).padStart(10,'0')+' 00000 n \n'));
  put(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return new Blob(chunks,{type:'application/pdf'});
}
async function souvenir(group,x){
  await document.fonts.ready;
  const pages=[],c=document.createElement('canvas'),ctx=c.getContext('2d');
  c.width=1260;c.height=1785;
  let y;
  function flush(){
    pages.push(Uint8Array.from(atob(c.toDataURL('image/jpeg',.94).split(',')[1]),v=>v.charCodeAt(0)));
  }
  function page(){
    ctx.fillStyle='#fff9f0';ctx.fillRect(0,0,c.width,c.height);
    ctx.strokeStyle='#663651';ctx.lineWidth=6;ctx.strokeRect(40,40,1180,1705);
    ctx.fillStyle='#ffcad8';ctx.fillRect(44,44,1172,144);
    ctx.fillStyle='#482941';ctx.font='bold 48px Nunito, sans-serif';
    ctx.fillText('Sakura   /   '+({tickets:'VIP Bilet',memories:'Anı Defteri',passport:'Pasaport'})[group],96,132);
    ctx.font='bold 28px Nunito, sans-serif';ctx.fillText('WORKSHOP STUDIO     •     '+(pages.length+1),92,1696);
    y=260;
  }
  function space(h){if(y+h>1635){flush();page()}}
  function write(s,size=42){
    if(!s)return;
    const font='bold '+size+'px Nunito, sans-serif';
    const line=t=>{space(size);ctx.font=font;ctx.fillText(t,95,y);y+=size*1.35};
    ctx.font=font;
    for(const para of String(s).split('\n')){
      let buf='';
      for(const word of para.split(/(?<=\s)/u)){
        if(ctx.measureText(buf+word).width>1060&&buf){line(buf);buf=''}
        for(const ch of word){if(ctx.measureText(buf+ch).width>1060){line(buf);buf=''}buf+=ch}
      }
      line(buf);
    }
    y+=20;
  }
  async function illustration(url,height){
    const img=new Image();img.src=url;await img.decode();
    space(height+60);const ratio=Math.min(1060/img.width,height/img.height);
    const w=img.width*ratio,h=img.height*ratio;
    ctx.imageSmoothingEnabled=!url.startsWith('assets/');
    ctx.drawImage(img,(1260-w)/2,y-30,w,h);y+=h+60;
  }
  page();
  if(group==='tickets'){
    const lake=new Image();lake.src='assets/lake.webp';await lake.decode();
    ctx.imageSmoothingEnabled=false;ctx.drawImage(lake,0,20,200,55,44,188,1172,256);
    y=532;
    write(x.workshopTitle,60);write(x.serial+'   /   '+format(x.dateTime),36);write(x.location,38);
    write(x.holderName+' · '+x.seats+' kişilik');write(x.dressCode,36);write(x.note,38);
    write(x.checkedIn?'Damgalandı':x.stubTorn?'Onaylandı':'Onay bekliyor');
    const code=document.createElement('canvas');drawCode(code,x);
    const n=Math.min(605,code.width);
    space(n+62);
    ctx.save();ctx.setLineDash([14,12]);ctx.lineWidth=3;ctx.beginPath();
    ctx.moveTo(78,y-20);ctx.lineTo(1182,y-20);ctx.stroke();ctx.restore();
    y+=53;
    ctx.imageSmoothingEnabled=false;ctx.drawImage(code,82,y-30,n,n);
    ctx.font='bold 44px Nunito, sans-serif';ctx.fillText('Sana bir mesaj var',740,y+90);
    ctx.font='bold 34px Nunito, sans-serif';ctx.fillText('QR kodu okut.',740,y+150);
  }else if(group==='memories'){
    write(x.title,66);write(x.author+' · '+x.date);
    await illustration(validPhoto(x.photo)?x.photo:'assets/couple.webp',680);write(x.note);
  }else{
    write(user.name+' · '+x.length+' damga',60);
    for(const t of x){space(350);await illustration('assets/'+imageFor(t)+'.webp',150);write(t.workshopTitle);write(format(t.dateTime),34)}
  }
  flush();fileSave(pdf(pages),'Sakura-'+String(x.serial||group).replace(/[^\w-]/g,'_')+'.pdf');
}
