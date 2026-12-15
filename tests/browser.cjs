// Run from the repository root. Only fixture data can reach the mock transport.
const {chromium,firefox,webkit}=require('playwright');
const fs=require('node:fs'),assert=require('node:assert/strict');
const server=require('node:http').createServer((req,res)=>{
  const name=req.url.split('?')[0].replace(/^\/sakura\//,'')||'index.html';
  if(!/^(assets\/)?[\w.-]+$/.test(name)||!fs.existsSync(name)){res.writeHead(404);res.end();return}
  res.setHeader('Content-Type',({js:'text/javascript',html:'text/html',css:'text/css',webp:'image/webp',svg:'image/svg+xml',woff:'font/woff'})[name.split('.').pop()]||'text/plain');
  fs.createReadStream(name).pipe(res);
});
const base='http://127.0.0.1:8100/sakura/';
async function run(engine,width){
  const label=engine.name()+'-'+width;
  const browser=await engine.launch();
  const context=await browser.newContext({viewport:{width,height:width>900?800:844},reducedMotion:width<500?'reduce':'no-preference'});
  const p=await context.newPage(),errors=[];
  p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
  let state=null,rev=0;
  const mock=r=>{
    const req=r.request();
    if(!req.url().includes('firebasedatabase.app'))return r.abort();
    const headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET,PUT,OPTIONS','Access-Control-Allow-Headers':'*','Access-Control-Expose-Headers':'ETag'};
    if(req.method()==='OPTIONS')return r.fulfill({status:204,headers});
    if(req.method()==='PUT'){
      assert.equal(req.headers()['if-match'],'"'+rev+'"');
      state=req.postDataJSON();rev++;
    }
    headers.ETag='"'+rev+'"';
    return r.fulfill({headers,contentType:'application/json',body:JSON.stringify(req.url().includes('updatedAt')?state?.updatedAt||0:state)});
  };
  await context.route('https://**/*',mock);
  p.setDefaultTimeout(7000);
  const click=s=>p.locator(s).first().click();
  const check=async name=>{
    await p.evaluate(()=>document.fonts.ready);
    await p.screenshot({path:'results/'+label+'-'+name+'.png',fullPage:true});
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Overflow '+name);
    assert.deepEqual(errors,[]);
  };
  const download=async s=>{
    const [d]=await Promise.all([p.waitForEvent('download'),click(s)]);
    const path='results/'+label+'-'+d.suggestedFilename();
    await d.saveAs(path);
    assert.ok(fs.statSync(path).size>100);
  };
  try{
    await p.goto(base);await check('login');
    await click('#help');await click('#close');
    if(width>900){await click('#motion');await click('#motion')}
    await click('#sky');await click('#sound');await click('#tune');await click('#tune');
    await click('#randomRoom');await click('#resetRoom');await click('#randomRoom');await p.fill('#name','Aylin');await click('input[value="guest"]');await click('.join');
    await click('#dice');await click('#male');await click('#female');await check('character');await click('#content .primary');
    await click('#friends');await click('#anotherIdea');await click('#tryIdea');assert.ok(await p.inputValue('input[name=title]'));await click('#close');
    await click('.idea button');assert.equal(await p.inputValue('input[name=title]'),'İkiz kahve fincanları');await click('#close');
    await click('#create');await click('#idea');await p.fill('input[name=title]','İki fincan <3');await click('input[name=surprise]');await click('#content .primary');
    await click('[data-do=edit]');await p.fill('input[name=location]','Bahçe');await click('#content .primary');await check('workshops');
    await p.locator('#modal').waitFor({state:'hidden'});
    await p.locator('footer .status[data-state=online]').waitFor();
    const visitor=await browser.newContext({viewport:{width,height:844}});
    await visitor.route('https://**/*',mock);
    const second=await visitor.newPage();
    second.setDefaultTimeout(7000);
    await second.goto(base);
    await second.fill('#name','Deniz');await second.fill('#room',await p.inputValue('#room'));
    await second.click('.join');await second.click('#close',{timeout:6000});
    assert.equal(await second.locator('#view').getByText('İki fincan <3').count(),0);
    await second.locator('[data-do=book]').first().click();
    assert.ok(!(await second.innerText('#content')).includes('Bahçe'));
    await visitor.close();
    await click('[data-do=book]');await p.fill('[name=secretMsg]','Selam 🌸');await click('#content .primary');
    await click('[data-do=qr]');await p.getByText('“Selam 🌸”').waitFor();await click('#close');
    await click('[data-do=tear]');await p.locator('[data-do=check]').waitFor();await check('tickets');
    await download('[data-do=pdf]');await download('[data-do=calendar]');await click('[data-do=check]');
    await click('a[href="#passportSection"]');await p.getByText('1 damga').waitFor();await check('passport');await download('[data-do=passport]');
    await click('a[href="#memoriesSection"]');await p.getByText('İlk anınızı buraya ekleyin.').waitFor();await click('#create');
    await p.fill('[name=title]','Çiçek');await p.fill('[name=note]','Bugün çok güzeldi.');
    await p.setInputFiles('[name=image]','assets/clay.webp');await click('#content .primary');await p.locator('.photo').waitFor();await check('memory');await download('[data-do=pdf]');
    await click('#jukebox');await p.fill('[name=song]','İlk gün');await click('#content .primary');
    await p.locator('#modal').waitFor({state:'hidden'});
    await p.locator('footer .status[data-state=online]').waitFor();
    assert.equal(state?.song?.title,'İlk gün');
    assert.equal(state.memories.length,1);
    assert.equal(state.tickets[0].checkedIn,true);
    await p.reload();await p.locator('.photo').waitFor();await check('reload');
    await click('[data-do=remove]');await click('#content .primary');
    await click('a[href="#ticketsSection"]');await click('[data-do=remove]');await click('#content .primary');
    await click('nav a[href="#workshopsSection"]');await click('[data-do=remove]');await click('#content .primary');
    await click('#account');await download('#downloadRoom');await click('#logout');await p.locator('#loginForm').waitFor();await check('logout');
    for(const w of [320,375,768,900,901,1024,1440]){
      await p.setViewportSize({width:w,height:768});
      assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Login overflow '+w);
    }
    for(const seats of [2,'2']){
      const payload=Buffer.from(JSON.stringify(['VIP-123','Kupa','2027-02-14T19:30','Bahçe',seats,'Sürpriz 💌'])).toString('base64url');
      await p.goto(base+'?scan='+typeof seats+'#vip='+payload);
      await p.getByText('“Sürpriz 💌”').waitFor();
    }
    assert.deepEqual(errors,[]);
    console.log('PASS',label);
  }finally{await browser.close()}
}
server.listen(8100,'127.0.0.1',async()=>{
  fs.mkdirSync('results',{recursive:true});
  for(const engine of [chromium,webkit,firefox])for(const width of [1366,390]){
    try{await run(engine,width)}catch(e){console.error(engine.name(),width,e);process.exitCode=1}
  }
  server.close();
});
