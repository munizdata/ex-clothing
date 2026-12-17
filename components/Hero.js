'use client';
import {useState,useRef} from 'react';
import Link from 'next/link';
import {photo,findProduct} from '@/lib/data';
import Header from './Header';
import Icon from './Icons';
const frames=[
  {img:1, alt:'Una mujer con la camiseta Trazo camina por una calle mojada de noche', label:'Colección 01  /  Nocturna', text:<>Lo que fuiste<br/>no es <i>lo que serás.</i></>, action:'Ver colección', href:'/coleccion', item:'camiseta-hueso'},
  {img:9, alt:'Una chica elige una chaqueta vaquera entre varias prendas EX', label:'Segunda vida  /  Solo EX', text:<>De mi armario<br/><i>al tuyo.</i></>, action:'Ver segunda mano', href:'/segunda-vida', item:'chaqueta-denim-usada'},
  {img:13, alt:'Una creadora dibuja en su tableta junto a una camiseta estampada', label:'Creadores  /  Estudio EX', text:<>Tu dibujo,<br/><i>en la calle.</i></>, action:'Probar mi diseño', href:'/tu-idea'}
];
export default function Hero() {
  const [index,set]=useState(0);
  const start=useRef(null);
  const advance=step=>set(i=>(i+step+frames.length)%frames.length);
  const frame=frames[index], item=findProduct(frame.item);
  return <section className={'hero slide'+index} aria-label="Campañas de EX" aria-roledescription="carrusel"
    onTouchStart={e=>{start.current=e.touches[0]}}
    onTouchEnd={e=>{if(!start.current)return; const dx=e.changedTouches[0].clientX-start.current.clientX;
      if(Math.abs(dx)>65 && Math.abs(e.changedTouches[0].clientY-start.current.clientY)<45)advance(dx<0?1:-1); start.current=null;}}>
    <Header overlay/>
    <img key={frame.img} className="backdrop" alt={frame.alt} fetchPriority="high" src={photo(frame.img)}/>
    <div className="heroBody" aria-live="polite" aria-atomic="true">
      <div key={index} className="reveal">
        <p className="kicker">{frame.label}</p>
        <h1>{frame.text}</h1>
        <Link className="btn" href={frame.href}>{frame.action}<Icon name="arrow"/></Link>
      </div>
    </div>
    <div className="heroBase">
      <div className="controls">
        <button aria-label="Campaña anterior" className="icon" onClick={()=>advance(-1)}><Icon name="back"/></button>
        <span className="micro">0{index+1}</span><div className="progress"><div style={{width:((index+1)*100/frames.length)+'%'}}/></div><span className="micro">03</span>
        <button aria-label="Campaña siguiente" className="icon" onClick={()=>advance(1)}><Icon name="arrow"/></button>
      </div>
      {item ? <Link className="look" href={'/producto/'+item.slug}>
        <img src={photo(item.image)} alt=""/><span><small>Ver modelo</small>{item.name}</span><Icon name="up" size={17}/>
      </Link> : <Link className="look" href="/comunidad">Comunidad <Icon name="up"/></Link>}
    </div>
  </section>;
}
