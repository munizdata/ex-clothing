import {notFound} from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AddToBag from './AddToBag';
import {Save} from '@/components/ProductCard';
import Gallery from '@/components/Gallery';
import {products,findProduct,money,people} from '@/lib/data';
import Icon from '@/components/Icons';
export function generateStaticParams(){return products.map(({slug})=>({slug}))}
export async function generateMetadata({params}) {return {title:(findProduct((await params).slug)?.name||'Prenda')+' · EX'}}
export default async function Product({params}){
  const p=findProduct((await params).slug);
  if(!p) notFound();
  const other=p.original?findProduct(p.original):products.find(x=>x.original===p.slug);
  const person=people.find(u=>p.seller?u.id===p.seller:u.wear.includes(p.slug));
  return <main><Header/>
    <div className="detail">
      <Gallery p={p}/>
      <article className="info">
        <Link className="line" href={p.size?'/segunda-vida':'/coleccion'}><Icon name="back" size={17}/>{p.size?'Segunda vida':'Nocturna'}</Link>
        <div className="bar"><h1>{p.name}</h1><Save p={p}/></div>
        <div className="bar"><span>{p.color}</span><strong>{money(p.price)}</strong></div>
        <p>{p.story}</p>
        <AddToBag p={p}/>
        {other && <Link className="paired" href={'/producto/'+other.slug}>
          <span>{p.size?'Ver modelo nuevo':'Segunda vida · Talla '+other.size} · {other.color} · {money(other.price)}</span><Icon name="up" size={17}/>
        </Link>}
        <Link className="paired" href={'/comunidad/perfil?id='+person.id}>{p.size?'En venta por':'En el armario de'} @{person.id}<Icon name="up" size={17}/></Link>
        <details><summary>Sobre esta prenda</summary><p>{p.size?'Prenda de ejemplo del mercado de segunda mano de EX. Las fotos y el estado son ilustrativos.':'La colección se plantea en algodón ecológico y con fabricación española. Medidas y composición final pendientes de la primera muestra.'}</p></details>
        <details><summary>Disponibilidad y envíos</summary><p>Estás viendo un prototipo. Puedes probar la bolsa. La venta y los envíos aún no están disponibles.</p></details>
      </article>
    </div><Footer/>
  </main>;
}
