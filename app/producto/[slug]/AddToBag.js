'use client';
import {useState} from 'react';
import Link from 'next/link';
import {sizes} from '@/lib/data';
import {useBag} from '@/components/BagProvider';
import Icon from '@/components/Icons';

export default function AddToBag({p}) {
  const {items,change,ready}=useBag();
  const [size,select]=useState(p.size||'');
  const [added,setAdded]=useState(false);
  const qty=items.find(i=>i.slug===p.slug && i.size===size)?.qty||0;
  return <div className="purchase">
    {p.size ? <p>Talla {p.size} · Una sola unidad · {p.condition}</p> :
      <div role="group" aria-label="Elige tu talla" className="sizes">
        {sizes.map(s=><button key={s} aria-pressed={size===s} onClick={()=>{select(s);setAdded(false)}}>{s}</button>)}
      </div>}
    {(qty && (added || p.size || qty>=10)) ?
      <Link className="btn" href="/bolsa"><Icon name="tick"/> En la bolsa · Ver bolsa <Icon name="arrow"/></Link> :
      <button className="btn" disabled={!size||!ready} onClick={()=>{change(p.slug,size,1);setAdded(true)}}>
        {size?'Añadir a la bolsa':'Elige tu talla'}<Icon name="bag" size={18}/></button>}
    <small>Precio de muestra · Compra simulada</small>
  </div>;
}
