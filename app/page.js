import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Newsletter from '@/components/Newsletter';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/data';

const looks = [
  ['/img/EX-02.jpg', 'Chico con sudadera negra estampada en un andén de metro'],
  ['/img/EX-03.jpg', 'Mujer con chaqueta vaquera sentada en una azotea de noche'],
  ['/img/EX-04.jpg', 'Tres amigos con ropa EX a la salida de un club'],
];

export default function Home() {
  return (
    <main>
      <section className="cover hero scrim scrim--top" aria-label="Campaña">
        <img src="/img/EX-01.jpg" alt="Mujer con abrigo largo caminando de noche por una calle mojada" style={{ objectPosition: '78% 50%' }} />
        <Header overlay />
        <div className="cover__text hero__row">
          <h1 className="h-xl">Lo que fuiste <span className="it">no es</span><br />lo que serás.</h1>
          <Link href="/coleccion" className="label link-line">Descubrir</Link>
        </div>
      </section>

      <section className="grid3" aria-label="Lookbook">
        {looks.map(([src, alt]) => (
          <Link key={src} href="/coleccion" className="cover r34 zoom"><img src={src} alt={alt} /></Link>
        ))}
      </section>

      <section className="section">
        <div className="section__head">
          <h2 className="h-m">Nuevo</h2>
          <Link href="/coleccion" className="label tap">Ver todo</Link>
        </div>
        <div className="products">
          {products.filter((p) => p.type === 'nuevo').map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
      </section>

      <section className="mosaic" aria-label="Segunda vida" style={{ paddingTop: 'clamp(48px, 7vw, 96px)' }}>
        <Link href="/segunda-vida" className="cover r1610 scrim zoom" style={{ flex: '2 1 560px' }}>
          <img src="/img/EX-09.jpg" alt="Chica revisando ropa EX de segunda mano en una tienda de noche" />
          <p className="cover__text h-m">Segunda vida<br /><span className="label" style={{ fontFamily: 'var(--font-sans)' }}>Ropa EX de segunda mano →</span></p>
        </Link>
        <div className="cover" style={{ flex: '1 1 300px', minHeight: 420 }}>
          <img src="/img/EX-10.jpg" alt="Camiseta negra usada con estampado gastado sobre un sofá de terciopelo" style={{ position: 'absolute', inset: 0 }} />
        </div>
      </section>

      <section className="mosaic" aria-label="Devolver y hecho aquí">
        <Link href="/segunda-vida" className="cover r45 scrim zoom" style={{ flex: '1 1 380px' }}>
          <img src="/img/EX-11.jpg" alt="Repartidor en bici recogiendo una bolsa en un portal de noche" />
          <p className="cover__text h-m">Tu EX sigue viva.<br /><span className="it">Dale otra historia.</span></p>
        </Link>
        <div className="cover scrim" style={{ flex: '2 1 560px', minHeight: 420 }}>
          <img src="/img/EX-12.jpg" alt="Dos personas levantando una pantalla de serigrafía en un taller de barrio" style={{ position: 'absolute', inset: 0 }} />
          <p className="cover__text h-m">Fabricación española.<br /><span className="it">Algodón ecológico.</span></p>
        </div>
      </section>

      <section className="mosaic" aria-label="Tu idea">
        <div className="cover r1610" style={{ flex: '2 1 560px' }}>
          <img src="/img/EX-13.jpg" alt="Persona dibujando un diseño en una tableta de noche" />
        </div>
        <div className="panel" style={{ flex: '1 1 340px' }}>
          <p className="label" style={{ margin: 0 }}>Tu idea</p>
          <h2 className="h-m">Diséñala tú.<br /><span className="it">Si la hacemos, participas en su éxito.</span></h2>
          <Link href="/tu-idea" className="btn" style={{ alignSelf: 'flex-start' }}>Enviar mi idea</Link>
        </div>
      </section>

      <section className="mosaic" aria-label="Comunidad"><Link href="/comunidad" className="cover r1610 scrim zoom" style={{flex:'2 1 540px'}}><img src="/img/EX-04.jpg" alt="Amigos con ropa EX"/><h2 className="cover__text h-m">Tu estilo.<br/><span className="it">Tu comunidad.</span></h2></Link><div className="panel" style={{flex:'1 1 320px'}}><p className="label">EX / Comunidad</p><h2 className="h-m">Viste. Comparte. Crea.</h2><Link href="/comunidad" className="btn">Explorar comunidad</Link></div></section><div className="section" style={{ paddingBottom: 0 }}><Newsletter /></div>
      <Footer />
    </main>
  );
}
