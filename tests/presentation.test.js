import test from 'node:test';
import assert from 'node:assert/strict';
import {choicePresentation} from '../src/choicePresentation.js';
import {runBoot,bootAssets} from '../src/boot.js';
import {buildLesson,timelineFor,frameToStep} from '../src/guides.js';
import {generate} from '../src/learning.js';
import {skills} from '../src/catalog.js';
import {rat,key} from '../src/math.js';

test('la representación de todas las opciones es independiente de la clave correcta',()=>{
 for(const s of skills)for(let level=1;level<=3;level++)for(let seed=1;seed<=20;seed++){
  const q=generate(s.id,seed,level),p=choicePresentation(q);
  assert.equal(p.values.length,q.options.length);
  for(const o of q.options)assert.deepEqual(choicePresentation({...q,answer:o.value}),p);
  if(p.kind==='fraction')assert.ok(p.values.every(v=>typeof v==='object'&&v.d>0));
  else assert.ok(p.values.every(v=>typeof v==='string'));
  if(!q.choiceOnly)assert.ok(q.options.every(o=>typeof o.value==='object'));
 }
 const a={format:'integer',options:[{value:3},{value:rat(4)},{value:5},{value:rat(6)}]};
 assert.deepEqual(choicePresentation(a).values,['3','4','5','6']);
 const f=choicePresentation({format:'fraction',options:[{value:2},{value:rat(1,2)},{value:rat(3,2)},{value:rat(4)}]});
 assert.deepEqual(f.values.map(v=>v.d),[1,2,2,1]);
});

test('carga real: permanece en 0 sin tareas concluidas y solo llega a 100 con las ocho',async()=>{
 const releases=[],seen=[],defer=()=>new Promise(resolve=>releases.push(resolve));
 const task=runBoot({loadApp:defer,loadProfiles:defer,loadCatalog:defer,loadImage:defer,onProgress:p=>seen.push(p)});
 assert.equal(releases.length,3+bootAssets.length);assert.deepEqual(seen.map(p=>p.percent),[0]);
 await new Promise(r=>setTimeout(r,30));assert.equal(seen.at(-1).percent,0);
 for(let i=0;i<releases.length;i++){releases[i](i===0?{default:'APP'}:i===1?{data:'PROFILES'}:'ready');await new Promise(r=>setImmediate(r));assert.equal(seen.at(-1).completed,i+1);if(i<7)assert.ok(seen.at(-1).percent<100);}
 assert.deepEqual(await task,{App:'APP',initialData:{data:'PROFILES'}});assert.equal(seen.at(-1).percent,100);
 assert.deepEqual(seen.map(p=>p.percent),[0,12,25,37,50,62,75,87,100]);
});

test('un recurso fallido impide declarar carga completa; un intento nuevo puede terminar',async()=>{
 const seen=[],loadApp=async()=>({default:'APP'}),loadProfiles=async()=>({data:{}}),loadCatalog=async()=>85;
 await assert.rejects(runBoot({loadApp,loadProfiles,loadCatalog,loadImage:async src=>{if(src.includes('think'))throw Error('missing');return src;},onProgress:p=>seen.push(p)}),/missing/);
 await new Promise(r=>setImmediate(r));assert.ok(seen.every(p=>p.percent<100));
 const good=[];await runBoot({loadApp,loadProfiles,loadCatalog,loadImage:async s=>s,onProgress:p=>good.push(p)});assert.equal(good[0].percent,0);assert.equal(good.at(-1).percent,100);
});

test('255 guías conservan el problema, incluyen significado, ejemplo, comprobación y capítulos continuos',()=>{
 for(const s of skills)for(let level=1;level<=3;level++){
  const original=generate(s.id,s.seed,level),q=buildLesson(original),words=q.steps.reduce((n,st)=>n+st.text.split(/\s+/).length,0);
  assert.equal(key(q.answer),key(original.answer));assert.equal(q.prompt,original.prompt);assert.ok(words>=200,s.id);
  assert.ok(q.conceptSteps>=4);assert.ok(q.steps.slice(0,q.conceptSteps).every(st=>st.phase==='idea'));
  assert.ok(q.steps[q.conceptSteps].text.includes(original.prompt));
  assert.deepEqual(q.steps.slice(q.conceptSteps+1,-1),original.steps.map(st=>({...st,phase:'example'})));
  assert.equal(q.steps.at(-1).phase,'review');
  const timeline=timelineFor(q);let end=0;timeline.chapters.forEach((c,i)=>{assert.equal(c.start,end);assert.equal(frameToStep(c.start,timeline),i);assert.equal(frameToStep(c.start+c.frames-1,timeline),i);assert.ok(c.frames>=210);end+=c.frames;});assert.equal(end,timeline.total);
 }
});

test('la aventura concreta de la suma conserva dos grupos y cuenta exactamente cinco',()=>{
 const s=skills.find(s=>generate(s.id,s.seed,1).kind==='add-simple'),q=buildLesson(generate(s.id,s.seed,1));
 const counted=q.steps.find(st=>st.diagram?.mode==='counted').diagram;
 assert.equal(counted.a,2);assert.equal(counted.b,3);assert.equal(counted.a+counted.b,5);
 assert.ok(q.steps.some(st=>st.text.includes('igual a')));assert.ok(q.steps.some(st=>st.text.includes('una sola vez')||st.text.includes('cada objeto')));
});
