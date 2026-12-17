'use client';
import Link from 'next/link';
import {useState} from 'react';
import {money,photo} from '@/lib/data';
import {useBag} from './BagProvider';
import Dialog from './Dialog';
import Icon from './Icons';
import AddToBag from '@/app/producto/[slug]/AddToBag';

export function Save({p}) {
  const {saved,toggle}=useBag();
  const liked=saved.includes(p.slug);
  return <button aria-label={(liked?'Quitar de favoritos ':'Guardar en favoritos ')+p.name} aria-pressed={liked} className="icon save" onClick={()=>toggle('saved',p.slug)}>
    <Icon name="heart" filled={liked}/>
  </button>;
}
export default function Card({p}){
  const [open,set]=useState(false);
  return <article className="card">
    <Link href={'/producto/'+p.slug}>
      <div className="cardPhoto">
        <img loading="lazy" alt={p.alt} src={photo(p.image)}/>
        {p.size && <span className="tag">{p.condition} · {p.size}</span>}
      </div>
      <div className="meta"><span>{p.name}</span><span>{money(p.price)}</span></div>
      <small>{p.color}{p.size && ' · @'+p.seller}</small>
    </Link>
    <Save p={p}/>
    <button className="icon quick" aria-label={'Compra rápida '+p.name} onClick={()=>set(true)}><Icon name="plus"/></button>
    {open && <Dialog close={()=>set(false)} label={'Compra rápida '+p.name}>
      <p className="kicker">{p.size?'Segunda vida':'Nocturna'}</p>
      <div className="mini large"><img src={photo(p.image)} alt={p.alt}/><span>{p.name}<small>{p.color}</small></span>{money(p.price)}</div>
      <AddToBag p={p}/>
      <Link className="line" href={'/producto/'+p.slug}>Ver ficha completa <Icon name="up" size={16}/></Link>
    </Dialog>}
  </article>;
}
