'use client';
import {useState,useRef} from 'react';
import {useBag} from './BagProvider';
import Icon from './Icons';

const initial={color:'Hueso',width:36,y:34,image:'',name:''};
export default function Studio(){
  const {design,patch,ready}=useBag();
  const [edit,set]=useState(null);
  const [error,warn]=useState('');
  const [busy,wait]=useState(false);
  const seq=useRef(0);
  const draft=edit||design||initial;
  const update=obj=>set(old=>({...(old||design||initial),...obj}));
  const dark=draft.color==='Negro';
  async function load(e){
    const file=e.target.files[0]; e.target.value='';
    if(!file)return;
    warn('');
    if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>8000000){
      warn('Elige un PNG, JPG o WebP de hasta 8 MB.');return;
    }
    const id=++seq.current;
    wait(true);
    try{
      const bitmap=await createImageBitmap(file);
      const canvas=document.createElement('canvas');
      const scale=Math.min(1,600/Math.max(bitmap.width,bitmap.height));
      canvas.width=Math.max(1,Math.round(bitmap.width*scale));
      canvas.height=Math.max(1,Math.round(bitmap.height*scale));
      canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);
      bitmap.close();
      if(id===seq.current)update({image:canvas.toDataURL('image/webp',.9)});
    }catch{warn('No hemos podido abrir esa imagen. Prueba otra.')}
    finally{if(id===seq.current)wait(false)}
  }
  return <section className="studio">
    <div className="mock">
      <svg viewBox="0 0 400 400" role="img" aria-label={'Boceto de camiseta en '+draft.color}>
        <path d="M153 43 Q200 63 247 43 L320 69 380 155 319 193 294 160 300 360 Q200 372 100 360 L106 160 81 193 20 155 80 69Z" fill={dark?'#181817':'#f1ece0'}/>
        <g fill="none" stroke={dark?'#484847':'#c3bdb3'} strokeWidth="1.5">
          <path d="M153 43C158 91 242 91 247 43M143 47C150 106 250 106 257 47M80 69Q110 109 106 160M320 69Q290 109 294 160M100 350Q200 362 300 350M26 146l61 38M374 146l-61 38"/>
        </g>
        {draft.image?<image href={draft.image} x={200-draft.width*2} y={draft.y*4} width={draft.width*4} height={draft.width*4} preserveAspectRatio="xMidYMid meet"/>:
          <g transform={'translate('+(200-draft.width*2)+' '+draft.y*4+') scale('+(draft.width*4/100)+')'}>
            <path d="M4 20Q130-12 64 43T24 88L92 72M20 5L71 96M5 72L93 12" fill="none" stroke={dark?'#eee9df':'#191816'} strokeWidth="6"/>
          </g>}
      </svg>
      <span className="micro">EX / {draft.name||'Boceto 01'} · {draft.color}</span>
    </div>
    <div className="studioTools">
      <p className="kicker">Creadores · Estudio EX</p><h1>Tu diseño</h1>
      <p>Prueba tu dibujo en una camiseta. El boceto se queda en este navegador y no se envía a EX.</p>
      <div className="stack">
        <label>Nombre del diseño<input value={draft.name} maxLength="36" onChange={e=>update({name:e.target.value})} placeholder="Boceto 01"/></label>
        <label>Tu archivo · PNG, JPG o WebP hasta 8 MB<input type="file" accept="image/png,image/jpeg,image/webp" disabled={busy} onChange={load}/></label>
        {error && <span role="alert">{error}</span>}
        <div className="sizes" role="group" aria-label="Color de camiseta">{['Hueso','Negro'].map(color=><button key={color} aria-pressed={color===draft.color} onClick={()=>update({color})}>{color}</button>)}</div>
        <label>Tamaño del estampado<input type="range" min="12" max="44" value={draft.width} onChange={e=>update({width:+e.target.value})}/></label>
        <label>Posición vertical<input type="range" min="24" max="42" value={draft.y} onChange={e=>update({y:+e.target.value})}/></label>
        <button className="btn" disabled={!ready||busy||Boolean(design && !edit)} onClick={()=>{patch({design:draft});set(null)}}>
          {design && !edit?<><Icon name="tick"/>Boceto guardado</>:'Guardar boceto'}
        </button>
        {(edit||design) && <button className="line" disabled={busy} onClick={()=>{patch({design:null});set(null);warn('')}}>Borrar boceto</button>}
      </div>
    </div>
  </section>;
}
