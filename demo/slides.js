const { chromium } = require('/Users/arushin/Downloads/prodigy/node_modules/playwright');
(async()=>{
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1920,height:1080}});
  for(let n=1;n<=7;n++){
    await p.goto(`http://127.0.0.1:8795/site/slides.html?video=1&s=${n}`,{waitUntil:'networkidle'});
    await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(900);
    await p.screenshot({path:`${process.argv[2]}/slide-${n}.png`});
  }
  await b.close();
})();
