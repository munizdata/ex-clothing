'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useState} from 'react';
import {nav, products, money, photo} from '@/lib/data';
import {useBag} from './BagProvider';
import Icon, {Mark} from './Icons';
import Dialog from './Dialog';

const plain=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function Search({close}) {
  const [q,set]=useState('');
  const hits=products.filter(p=>plain([p.name,p.color,p.size,p.size?'segunda vida':'nuevo'].join(' ')).includes(plain(q.trim())));
  return <div>
    <h2>Buscar prendas</h2>
    <input autoFocus type="search" aria-label="Buscar por prenda o color" value={q} onChange={e=>set(e.target.value)} placeholder="Prenda, modelo o color"/>
    <p className="micro muted" role="status">{hits.length} {hits.length===1?'resultado':'resultados'}</p>
    {!hits.length && <button className="line" onClick={()=>set('')}>Borrar búsqueda</button>}
    {hits.map(p=><Link className="mini" onClick={close} key={p.slug} href={'/producto/'+p.slug}>
      <img alt="" src={photo(p.image)}/><span>{p.name}<small>{p.color}{p.size && ' · Segunda vida · '+p.size}</small></span>{money(p.price)}
    </Link>)}
  </div>;
}

export default function Header({overlay=false}){
  const [panel,set]=useState('');
  const {items,saved}=useBag();
  const count=items.reduce((a,i)=>a+i.qty,0);
  const pathname=usePathname();
  const close=()=>set('');
  const links=nav.map(([url,label])=><Link href={url} key={url} onClick={close} aria-current={pathname===url?'page':undefined}>{label}</Link>);
  return <header className={'mast'+(overlay?' overlay':'')}>
    <button className="icon mobile" aria-label="Abrir menú" onClick={()=>set('menu')}><Icon name="menu"/></button>
    <Link href="/" className="brand" aria-label="EX · Inicio"><Mark/></Link>
    <nav aria-label="Principal" className="desktop">{links}</nav>
    <div className="tools">
      <button className="icon" aria-label="Buscar" onClick={()=>set('search')}><Icon name="search"/></button>
      <Link className="icon favLink" aria-label={'Favoritos, '+saved.length} href="/favoritos"><Icon name="heart" filled={saved.length>0}/></Link>
      <Link className="icon" href="/bolsa" aria-label={'Bolsa, '+count}><Icon name="bag"/><span>{count}</span></Link>
    </div>
    {panel==='search' && <Dialog close={close} label="Buscar"><Search close={close}/></Dialog>}
    {panel==='menu' && <Dialog close={close} label="Menú" variant="left">
      <Link href="/" className="brand" onClick={close} aria-label="Inicio"><Mark/></Link>
      <nav className="drawerNav">{links}<Link href="/favoritos" onClick={close}>Favoritos ({saved.length})</Link></nav>
    </Dialog>}
  </header>;
}

