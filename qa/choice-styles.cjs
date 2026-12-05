// Regression for the former correct-answer font leak, using the production UI.
const {chromium}=require(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES+'/playwright':'playwright');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
(async()=>{
 const {skills}=await import('../src/catalog.js'),{generate,placementPlan}=await import('../src/learning.js'),{key}=await import('../src/math.js'),{defaults,makeProfile}=await import('../src/profiles.js');
 const root=path.join(__dirname,'..'),out=path.join(__dirname,'output');fs.mkdirSync(out,{recursive:true});
 const server=http.createServer((req,res)=>{try{const f=path.join(root,'dist',req.url==='/'?'index.html':req.url.split('?')[0]);res.setHeader('Content-Type',({'.js':'application/javascript','.css':'text/css','.png':'image/png','.svg':'image/svg+xml'})[path.extname(f)]||'text/html');res.end(fs.readFileSync(f));}catch{res.statusCode=404;res.end();}});await new Promise(r=>server.listen(5174,'127.0.0.1',r));
 const browser=await chromium.launch({headless:true,...(process.env.MATHEMA_CHROME?{executablePath:process.env.MATHEMA_CHROME,args:['--no-sandbox','--no-zygote','--single-process','--disable-gpu']}:{})});
 let cases=0;try{
  const page=await browser.newPage({viewport:{width:320,height:850}}),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:5174/');
  // All 85 skills at the largest range, plus a fraction whose correct value is an integer.
  const questions=skills.map(s=>generate(s.id,s.seed,3));
  const integerFraction=skills.flatMap(s=>Array.from({length:30},(_,i)=>generate(s.id,i+1,1))).find(q=>q.format==='fraction'&&typeof q.answer==='object'&&q.answer.d===1);
  assert.ok(integerFraction);questions.push(integerFraction);
  for(const mode of ['placement','practice'])for(const q of questions){
   const d=defaults(),p=makeProfile('Prueba');p.onboarded=true;p.placement={status:'done',results:[]};
   p.run={id:'qa',mode,plan:placementPlan([]),pool:null,current:{skill:q.skill,level:q.level,seed:q.seed},index:0,total:mode==='placement'?18:6,results:[],seen:[],answered:null,streak:0,format:'choice',hintUsed:false,done:false};d.profiles=[p];
   await page.evaluate(d=>localStorage.setItem('cavii.mathema.v2',JSON.stringify(d)),d);await page.reload();await page.getByRole('button',{name:'Entrar a máthema',exact:true}).click();await page.locator('.profile-pick').click();await page.getByRole('button',{name:'Continuar donde iba',exact:true}).click();
   const style=await page.locator('.choice-grid>button').evaluateAll(bs=>bs.map(b=>{const value=b.querySelector('.choice-value'),nodes=[...value.querySelectorAll('*')].filter(e=>!e.children.length),c=getComputedStyle(b);return {button:{background:c.backgroundColor,border:c.borderWidth,padding:c.padding,height:b.getBoundingClientRect().height},leaves:nodes.map(n=>{const s=getComputedStyle(n);return{font:s.fontSize,weight:s.fontWeight,line:s.lineHeight,color:s.color,family:s.fontFamily}}),widthOK:value.scrollWidth<=value.clientWidth+1};}));
   const ix=q.options.findIndex(o=>key(o.value)===key(q.answer));assert.ok(ix>=0);
   for(const st of style){assert.deepEqual(st,style[ix],q.skill+' '+mode);assert.ok(st.widthOK,q.skill+' option overflow');}
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),q.skill+' horizontal overflow');
   await page.locator('.choice-grid>button').nth(ix).click();const selected=await page.locator('.choice-grid>button').nth(ix).locator('.choice-value').evaluate(v=>getComputedStyle(v).fontSize);assert.equal(selected,style[ix].leaves[0].font);
   if(q===integerFraction&&mode==='practice')await page.screenshot({path:path.join(out,'12-fraction-choice-uniform.png'),fullPage:true});
   cases++;if(cases%30===0)console.log('Checked '+cases+' answer screens');
  }
  assert.deepEqual(errors,[]);fs.writeFileSync(path.join(out,'choice-result.json'),JSON.stringify({passed:true,cases,width:320,allSkills:skills.length,modes:['placement','practice'],integerFraction:true,consoleErrors:errors},null,2));console.log('PASS: '+cases+' answer screens; uniform font, weight, line height, color, padding and card height; no overflow');
 }catch(e){console.error(e);process.exitCode=1;}finally{await browser.close();await new Promise(r=>server.close(r));}
})();
