'use client';
import {useState} from 'react';
import {products,sizes} from '@/lib/data';
import {useBag} from './BagProvider';
import Card from './ProductCard';
import Link from 'next/link';

export default function Catalog({mode='new'}){
  const {saved,ready}=useBag();
  const [category,choose]=useState('Todo');
  const [sort,order]=useState('');
  const [size,fit]=useState('');
  const list=products.filter(p=>mode==='saved'?saved.includes(p.slug):mode==='used'?p.size:!p.size);
  const cats=['Todo',...new Set(list.map(p=>p.category))];
  const shown=list.filter(p=>(category==='Todo'||category===p.category)&&(!size||!p.size||p.size===size));
  if(sort) shown.sort((a,b)=>(a.price-b.price)*Number(sort));
  if(mode==='saved' && !list.length) return <div className="empty">{ready && <><p>Pulsa el corazón de una prenda para guardarla aquí.</p><Link className="btn" href="/coleccion">Explorar la tienda</Link></>}</div>;
  return <>
    <div className="filters">
      <div className="tabs" role="group" aria-label="Categoría">
        {cats.map(c=><button aria-pressed={category===c} key={c} onClick={()=>choose(c)}>{c}</button>)}
      </div>
      <div className="sort">
        {mode==='used' && <select aria-label="Filtrar por talla" value={size} onChange={e=>fit(e.target.value)}>
          <option value="">Todas las tallas</option>{sizes.filter(s=>list.some(p=>p.size===s)).map(s=><option key={s}>{s}</option>)}
        </select>}
        <select value={sort} aria-label="Ordenar" onChange={e=>order(e.target.value)}>
          <option value="">Orden original</option><option value="1">Menor precio</option><option value="-1">Mayor precio</option>
        </select>
      </div>
    </div>
    <div className="grid">{shown.map(p=><Card key={p.slug} p={p}/>)}</div>
    {!shown.length && <div className="empty"><p>No hay prendas con esos filtros.</p><button className="line" onClick={()=>{choose('Todo');fit('')}}>Quitar filtros</button></div>}
  </>;
}
