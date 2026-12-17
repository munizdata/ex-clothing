'use client';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {useBag} from '@/components/BagProvider';
import {findProduct,money,photo} from '@/lib/data';
import Icon from '@/components/Icons';

export default function Bag(){
  const {items,change,ready}=useBag();
  const total=items.reduce((s,i)=>s+i.qty*findProduct(i.slug).price,0);
  return <main><Header/><section className="section">
    <p className="kicker">Compra simulada</p><h1>Tu bolsa</h1>
    {!items.length ? <div className="empty">{ready && <><p>Tu bolsa está vacía.</p><Link href="/coleccion" className="btn">Ver colección <Icon name="arrow"/></Link></>}</div> :
      <div className="bagLayout">
        <div>{items.map(i=>{
          const p=findProduct(i.slug);
          return <div key={i.id} className="bagItem">
            <Link href={'/producto/'+i.slug}><img src={photo(p.image)} alt={p.alt}/></Link>
            <div><Link href={'/producto/'+i.slug}>{p.name}</Link>
              <small>{p.color} · Talla {i.size}{p.size?' · Segunda vida':''}</small>
              <div className="amount">
                {!p.size && <><button className="icon" aria-label={'Restar '+p.name} disabled={i.qty===1} onClick={()=>change(i.slug,i.size,-1)}><Icon name="minus" size={15}/></button>
                {i.qty}<button className="icon" aria-label={'Sumar '+p.name} disabled={i.qty>=10} onClick={()=>change(i.slug,i.size,1)}><Icon name="plus" size={15}/></button></>}
                <button className="line" onClick={()=>change(i.slug,i.size,-i.qty)}>Quitar</button>
              </div>
            </div>
            <strong>{money(i.qty*p.price)}</strong>
          </div>;
        })}</div>
        <aside><div className="bar"><h2>Subtotal</h2><span aria-live="polite">{money(total)}</span></div>
          <p>Precios orientativos. En esta versión no se realizan pedidos ni cobros.</p>
          <Link className="btn" href="/coleccion">Seguir viendo prendas <Icon name="arrow"/></Link>
        </aside>
      </div>}
  </section><Footer/></main>;
}
