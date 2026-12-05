import {numberText,frac} from './math.js';
// Only the displayed options and the requested format are used here. The answer key is deliberately absent.
export function choicePresentation({format,choiceOnly,options}) {
 const kind=choiceOnly?'text':format==='fraction'?'fraction':format==='decimal'?'decimal':'number';
 const values=options.map(o=>kind==='fraction'?(typeof o.value==='object'?o.value:frac(Number(o.value),1)):typeof o.value==='object'?numberText(o.value):String(o.value));
 const longest=Math.max(...values.map(v=>typeof v==='object'?Math.max(String(v.n).length,String(v.d).length):v.length));
 return {kind,values,fontSize:kind==='text'?(longest>12?21:27):(longest>5?24:29),wide:kind==='text'&&longest>8};
}
export function choiceLabel(value){return typeof value==='object'?`${value.n} sobre ${value.d}`:String(value);}
