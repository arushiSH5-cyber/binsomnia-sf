const { chromium } = require('/Users/arushin/Downloads/prodigy/node_modules/playwright');
const fs=require('fs'),D=process.argv[2];
const sc=JSON.parse(fs.readFileSync(D+'/scenes.json'));
const b64=f=>'data:image/png;base64,'+fs.readFileSync(D+'/'+f).toString('base64');
(async()=>{
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1920,height:1080}});
  for(let i=0;i<sc.length;i++){const s=sc[i];
    if(!fs.existsSync(D+'/'+s.img)){console.log('missing',s.img);continue}
    if(!s.t){fs.copyFileSync(D+'/'+s.img,`${D}/v/f${String(i).padStart(2,'0')}.png`);continue}
    await p.setContent(`<html><head><link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@800&family=Plus+Jakarta+Sans:wght@600;700&display=swap" rel="stylesheet"><style>
    body{margin:0;width:1920px;height:1080px;overflow:hidden;font-family:'Plus Jakarta Sans';color:#3D3553;background:
    radial-gradient(40% 50% at 12% 18%,#FFD9E8 0,transparent 70%),radial-gradient(45% 55% at 88% 12%,#E5DBFF 0,transparent 70%),
    radial-gradient(45% 50% at 85% 88%,#D4F1E2 0,transparent 70%),radial-gradient(40% 50% at 10% 90%,#FFF0C9 0,transparent 70%),#F6F0FF}
    .ph{position:absolute;left:300px;top:60px;width:440px;height:952px;border-radius:64px;background:#2b2538;padding:14px;box-shadow:0 30px 0 rgba(61,53,83,.12),0 60px 90px rgba(61,53,83,.3);transform:rotate(-3deg)}
    .ph img{width:100%;height:100%;object-fit:cover;object-position:top;border-radius:52px}
    .tx{position:absolute;left:880px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;width:900px}
    .n{display:inline-block;align-self:flex-start;background:#fff;border-radius:999px;padding:10px 26px;font-weight:700;font-size:28px;box-shadow:0 8px 0 rgba(61,53,83,.08),0 16px 30px rgba(61,53,83,.12)}
    h1{font-family:'Baloo 2';font-size:120px;margin:24px 0 10px;line-height:1}p{font-size:44px;font-weight:700;color:#6E6683;margin:0;line-height:1.3}
    </style></head><body><div class="ph"><img src="${b64(s.img)}"></div><div class="tx"><span class="n">Binsomnia SF · live demo</span><h1>${s.t}</h1><p>${s.s}</p></div></body></html>`,{waitUntil:'networkidle'});
    await p.evaluate(()=>document.fonts.ready);
    await p.screenshot({path:`${D}/v/f${String(i).padStart(2,'0')}.png`});
  }
  await b.close();
})();
