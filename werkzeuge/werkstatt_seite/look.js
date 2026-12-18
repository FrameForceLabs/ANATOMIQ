const {chromium}=require('playwright');
const serve=require('/home/user/raas-video/werkstatt/animation/engine/_server.js');
(async()=>{
 const s=await serve('/home/user/raas-video/werkstatt');
 const b=await chromium.launch();
 for (const [w,h,n] of [[1280,900,'desk'],[400,860,'phone']]){
  const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.goto(s.url+'/index.html',{waitUntil:'networkidle'});
  const sw=await p.evaluate(()=>document.documentElement.scrollWidth);
  await p.screenshot({path:`look_${n}.png`,fullPage:false});
  console.log(n,'scrollWidth',sw,'errors',errs.length);
 }
 await b.close(); s.close();
})();
