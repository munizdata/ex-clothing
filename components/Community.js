'use client';
import {useState} from 'react';
import {people,products,findProduct,photo} from '@/lib/data';
import Link from 'next/link';
import Card from './ProductCard';
import Icon from './Icons';
import {useBag} from './BagProvider';

function Follow({person}){
  const {following,toggle}=useBag();
  const on=following.includes(person.id);
  return <button aria-pressed={on} className="line" onClick={()=>toggle('following',person.id)}>{on?'Siguiendo':'Seguir'}</button>;
}
function Post({person:p}){
  const {hearts,toggle,comments,patch}=useBag();
  const liked=hearts.includes(p.id);
  const [open,set]=useState(false);
  const [msg,write]=useState('');
  const notes=comments[p.id]||[];
  const save=list=>patch({comments:{...comments,[p.id]:list}});
  const url='/comunidad/perfil?id='+p.id;
  return <article className="post">
    <div className="bar"><Link href={url}>@{p.id} <small>{p.city}</small></Link><Follow person={p}/></div>
    <Link href={url}><img src={photo(p.image)} alt={'Estilismo de '+p.name}/></Link>
    <div className="actions">
      <button className="icon" aria-label="Me gusta" aria-pressed={liked} onClick={()=>toggle('hearts',p.id)}><Icon name="heart" filled={liked}/>{p.likes+Number(liked)}</button>
      <button className="icon" aria-label="Comentarios" aria-expanded={open} onClick={()=>set(!open)}><Icon name="chat"/>{notes.length}</button>
      <Link className="line" href={url}>Ver armario <Icon name="up" size={16}/></Link>
    </div>
    <p>{p.caption}</p>
    {open && <div className="comments">
      {notes.map((n,i)=><div key={i}><p><strong>Tú </strong>{n}</p><button className="line" onClick={()=>save(notes.filter((_,k)=>k!==i))}>Eliminar</button></div>)}
      <form onSubmit={e=>{e.preventDefault();if(msg.trim()){save([...notes,msg.trim()]);write('')}}}>
        <input aria-label="Comentario" placeholder="Tu comentario" value={msg} maxLength={280} onChange={e=>write(e.target.value)}/>
        <button className="icon" disabled={!msg.trim()} aria-label="Añadir comentario"><Icon name="arrow"/></button>
      </form><small>Solo visible en este navegador.</small>
    </div>}
  </article>;
}
export function Feed(){
  const {following}=useBag();
  const [mine,show]=useState(false);
  const visible=people.filter(p=>!mine||following.includes(p.id));
  return <>
    <div className="tabs"><button aria-pressed={!mine} onClick={()=>show(false)}>Explorar</button><button aria-pressed={mine} onClick={()=>show(true)}>Siguiendo ({following.length})</button></div>
    {!visible.length && <div className="empty"><p>Sigue a alguien para ver aquí sus fotos.</p><button className="line" onClick={()=>show(false)}>Explorar perfiles</button></div>}
    <div className="posts">{visible.map(p=><Post key={p.id} person={p}/>)}</div>
  </>;
}
export function Profile({person:p}){
  const [tab,select]=useState('Armario');
  const sale=products.filter(x=>x.seller===p.id);
  return <section className="section profile">
    <Link className="line" href="/comunidad"><Icon name="back" size={16}/>Comunidad</Link>
    <div className="bio"><img alt="" src={photo(p.image)}/><div>
      <small>Perfil de ejemplo · {p.city}</small><h1>@{p.id}</h1><p>{p.bio}</p><Follow person={p}/>
    </div></div>
    <div className="tabs">{['Armario','Publicaciones','En venta'].map(t=><button key={t} aria-pressed={tab===t} onClick={()=>select(t)}>{t}</button>)}</div>
    {tab==='Publicaciones'?<Post person={p}/>:<div className="grid">
      {(tab==='Armario'?p.wear.map(findProduct):sale).map(x=><Card p={x} key={x.slug}/>)}
    </div>}
    {tab==='En venta' && !sale.length && <p>Ahora mismo no tiene prendas a la venta.</p>}
    <p className="muted">Cada persona elige qué enseñar en su perfil público. Las compras son privadas.</p>
  </section>;
}
