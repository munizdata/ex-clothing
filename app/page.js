import Link from 'next/link';
import Hero from '@/components/Hero';
import Footer from '@/components/Footer';
import Card from '@/components/ProductCard';
import Icon from '@/components/Icons';
import {products,people,photo} from '@/lib/data';

export default function Home(){
  return <main>
    <Hero/>
    <section className="section shopHome">
      <div className="bar"><h2>Últimas prendas</h2><Link className="line" href="/coleccion">Ver todas <Icon name="up" size={17}/></Link></div>
      <div className="grid">{products.filter(p=>!p.size).map(p=><Card p={p} key={p.slug}/>)}</div>
    </section>
    <section className="panels" aria-label="Participar en EX">
      {[[9,'Segunda vida','Compra y vende prendas EX','/segunda-vida'],[13,'Estudio EX','Prueba tu diseño en una camiseta','/tu-idea']].map(([img,title,cta,url])=>
        <Link className="panel" key={url} href={url}>
          <img loading="lazy" src={photo(img)} alt=""/><div><h2>{title}</h2><span className="line">{cta} <Icon name="up" size={17}/></span></div>
        </Link>)}
    </section>
    <section className="section">
      <div className="bar"><h2>EX en la calle</h2><Link href="/comunidad" className="line">Comunidad <Icon name="up" size={17}/></Link></div>
      <div className="portraits">{people.map(p=><Link className="panel" href={'/comunidad/perfil?id='+p.id} key={p.id}>
        <img src={photo(p.image)} loading="lazy" alt={'Estilismo de '+p.name}/>
        <div><span>@{p.id}</span><small>{p.city}</small></div></Link>)}</div>
    </section>
    <Link href="/nosotros" className="workshop"><img src={photo(12)} loading="lazy" alt="Dos personas levantan una pantalla de serigrafía"/>
      <div><p className="kicker">Sobre EX</p><h2>Fabricación española.<br/><i>Algodón ecológico.</i></h2><span className="line">Conoce el proyecto <Icon name="up" size={17}/></span></div>
    </Link>
    <Footer/>
  </main>;
}
