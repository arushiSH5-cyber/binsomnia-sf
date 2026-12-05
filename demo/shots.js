const { chromium } = require('/Users/arushin/Downloads/prodigy/node_modules/playwright');
const out=process.argv[2], mode=process.argv[3]||'local';
(async()=>{
  const b=await chromium.launch();
  const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
  const p=await ctx.newPage();
  p.on('pageerror',e=>console.log('pageerror',e.message));
  const shot=async(n,wait=700)=>{await p.waitForTimeout(wait);await p.screenshot({path:`${out}/${n}.png`});console.log('shot',n)};
  const A=(a,v)=>p.evaluate(([a,v])=>{window.print=()=>{};act(a,v);render()},[a,v]);
  if(mode==='audit'){
    await p.goto('https://binsomnia-sf-7899f924.base44.app/',{waitUntil:'networkidle'});
    await p.waitForFunction(()=>B44.st==='on',null,{timeout:30000});
    await A('go','doctor'); await A('docbin','recycle');
    await p.setInputFiles('#docphoto',process.argv[4]);
    await p.waitForFunction(()=>!!docPhoto,null,{timeout:10000}); await p.evaluate(()=>render());
    await p.evaluate(()=>document.querySelector('[data-a="audit:1"]').scrollIntoView({block:'center'}));
    await A('audit'); await shot('audit-1',1500);
    const t0=Date.now(); await p.waitForFunction(()=>!AUDITBUSY,null,{timeout:120000});
    console.log('audit secs',(Date.now()-t0)/1000,'seen',await p.evaluate(()=>JSON.stringify(S.docSeen)));
    await p.evaluate(()=>{const e=document.querySelector('.fix')||document.querySelector('[data-a="tag:1"]');e&&e.scrollIntoView({block:'center'})});
    await shot('audit-2',900);
    await p.evaluate(()=>scrollTo(0,0)); await p.evaluate(()=>{const e=document.querySelector('[data-a="audit:1"]');e&&e.scrollIntoView({block:'start'})}); await shot('audit-3',600);
    await A('tag'); await p.emulateMedia({media:'print'}); await shot('audit-tag',400);
    await b.close();return;
  }
  if(mode==='ai'){
    await p.goto('https://binsomnia-sf-7899f924.base44.app/',{waitUntil:'networkidle'});
    await p.waitForFunction(()=>B44.st==='on',null,{timeout:30000});
    await A('go','scan');
    await p.setInputFiles('#photo',process.argv[4]);
    await p.waitForFunction(()=>!!photo,null,{timeout:10000});
    await p.evaluate(()=>render()); await shot('ai-1',300);
    await A('ai');
    await shot('ai-2',1200);
    const t0=Date.now();
    await p.waitForFunction(()=>!AIBUSY,null,{timeout:90000});
    console.log('ai secs',(Date.now()-t0)/1000,'item',await p.evaluate(()=>S.item));
    await shot('ai-3',600);
    await b.close();return;
  }
  await p.goto('http://127.0.0.1:8795/site/?local=1',{waitUntil:'networkidle'});
  await p.evaluate(()=>document.fonts.ready);
  await shot('01-home',1200);
  await A('go','scan'); await A('quiz','1'); if(!(await p.evaluate(()=>S.quiz)))await A('quiz','1');
  await shot('02-scan-list');
  await A('pick','pizza'); await shot('03-scan-guess');
  await A('guess','compost'); await shot('04-scan-right',500);
  await A('back'); await A('go','doctor'); await A('docbin','recycle');
  for(const id of ['bags','pizza','box','glass'])await A('see',id);
  await shot('05-doctor');
  await p.evaluate(()=>{const e=document.querySelector('[data-a="tag:1"]');e&&e.scrollIntoView({block:'start'})});
  await shot('06-doctor-fix');
  await A('tag'); await p.emulateMedia({media:'print'}); await shot('07-tag',400); await p.emulateMedia({media:'screen'});
  await A('doclog'); await p.evaluate(()=>scrollTo(0,0)); await shot('08-doctor-logged',600);
  await A('go','train'); await shot('09-train');
  await A('sprintgo');
  for(let k=0;k<5;k++){await p.evaluate(()=>{act('spr',ITEM[SP.cur].bin);render()});await p.waitForTimeout(250)}
  await shot('10-sprint',300);
  await A('sprstop'); await A('go','donate');
  for(let k=0;k<4;k++)await A('safe',String(k));
  await shot('11-donate');
  await A('go','tools'); await shot('12-tools');
  await A('go','home'); await shot('13-home-after',800);
  await b.close();
})();
