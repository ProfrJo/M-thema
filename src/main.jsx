import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {runBoot} from './boot';
import './style.css';
import './colorful.css';
class ErrorBoundary extends React.Component{
 constructor(p){super(p);this.state={error:false};}
 static getDerivedStateFromError(){return{error:true};}
 render(){return this.state.error?<main className="recovery"><h1>Vamos a intentarlo de nuevo</h1><p>La pantalla no pudo abrirse. Tu progreso guardado permanece en este dispositivo.</p><button onClick={()=>location.reload()}>Volver a abrir máthema</button></main>:this.props.children;}
}
function Boot(){
 const [progress,setProgress]=useState({percent:0,completed:0,total:8,label:'Abriendo máthema'}),[ready,setReady]=useState(null),[error,setError]=useState(''),[entered,setEntered]=useState(false),[attempt,setAttempt]=useState(0);
 useEffect(()=>{let active=true;setError('');setReady(null);runBoot({
 loadApp:()=>import('./App.jsx'),
 loadProfiles:async()=>{const {readDatabase}=await import('./profiles.js');return readDatabase();},
 loadCatalog:async()=>{const {skills}=await import('./catalog.js');if(!skills.length||new Set(skills.map(s=>s.id)).size!==skills.length)throw Error('No pudimos preparar el catálogo.');return skills.length;},
 onProgress:p=>{if(active)setProgress(p);}
 }).then(r=>{if(active)setReady(r);}).catch(e=>{if(active)setError(e.message||'No pudimos preparar la aplicación.');});return()=>{active=false;};},[attempt]);
 if(entered&&ready){const App=ready.App;return <App initialData={ready.initialData}/>;}
 return <main className="boot-screen"><div className="boot-sprinkles" aria-hidden="true"><span>+</span><span>×</span><span>÷</span><span>=</span></div><div className="boot-company">CAVII <strong>STUDIO</strong></div><img className="boot-logo" src="./logo-mathema.svg" alt="Logotipo de máthema"/><h1>máthema</h1><p className="boot-motto">Descubre. Comprende. ¡Inténtalo!</p><div className="boot-guide"><img src="./mascota/welcome.png" alt="Nuestra mascota dinosaurio te da la bienvenida"/></div><div className="boot-progress-card"><div className="boot-progress-title"><span>{error?'Necesitamos volver a intentarlo':progress.label}</span><strong>{progress.percent}%</strong></div><progress max="100" value={progress.percent} aria-label="Carga de la aplicación"/><small>{progress.completed} de {progress.total} preparativos completados</small>{error?<><p role="alert">{error}</p><button className="primary full" onClick={()=>setAttempt(n=>n+1)}>Reintentar la carga</button></>:<button className="primary full" disabled={!ready} onClick={()=>setEntered(true)}>{ready?'Entrar a máthema':'Preparando tu aventura…'}</button>}</div><p className="boot-author">Una idea de<br/><strong>Mtro. José Ortiz Calderón</strong></p></main>;
}
createRoot(document.getElementById('root')).render(<ErrorBoundary><Boot/></ErrorBoundary>);
