export const mascotAssets=['welcome','teacher','think','celebrate'].map(p=>`./mascota/${p}.png`);
export const bootAssets=['./logo-mathema.svg',...mascotAssets];
export function preloadImage(src){return new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>{const finish=()=>resolve(src);if(im.decode)im.decode().then(finish,reject);else finish();};im.onerror=()=>reject(Error('No pudimos cargar una imagen de la aplicación.'));im.src=src;});}
// The fraction is completed tasks / actual tasks, never elapsed time or estimated byte progress.
export async function runBoot({loadApp,loadProfiles,loadCatalog,loadImage=preloadImage,onProgress=()=>{}}){
 const jobs=[['Preparando las pantallas',loadApp],['Revisando tu progreso',loadProfiles],['Preparando los temas',loadCatalog],...bootAssets.map((src,i)=>[i?'Preparando a tu guía':'Preparando el logotipo',()=>loadImage(src)])];
 let completed=0;const results={};onProgress({completed,total:jobs.length,percent:0,label:'Abriendo máthema'});
 await Promise.all(jobs.map(async([name,fn],i)=>{const result=await fn();results[i]=result;completed++;onProgress({completed,total:jobs.length,percent:Math.floor(completed/jobs.length*100),label:completed===jobs.length?'¡Todo listo para aprender!':name});}));
 return {App:results[0].default,initialData:results[1]};
}
