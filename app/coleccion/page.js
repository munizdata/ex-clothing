import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/data';

export const metadata = { title: 'Colección · EX' };

const views = {
  nuevo: { title: 'Nuevo', img: '/img/EX-01.jpg', pos: '78% 50%', alt: 'Mujer con abrigo largo de noche', note: 'Hecho en España bajo pedido' },
  'segunda-vida': { title: 'Segunda vida', img: '/img/EX-09.jpg', alt: 'Tienda de segunda mano de noche', note: 'Ropa EX usada, revisada pieza a pieza' },
};

export default async function Coleccion({ searchParams }) {
  const { vista } = await searchParams;
  const key = vista === 'segunda-vida' ? 'segunda-vida' : 'nuevo';
  const v = views[key];
  return (
    <main>
      <Header />
      <section className="cover scrim" style={{ height: '46vh', minHeight: 320 }}>
        <img src={v.img} alt={v.alt} style={{ objectPosition: v.pos || '50% 50%' }} />
        <h1 className="cover__text h-l">{v.title}</h1>
      </section>
      <section style={{ padding: '28px var(--pad)' }}>
        <div role="tablist" aria-label="Colección" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 32 }}>
          {Object.entries(views).map(([k, t]) => (
            <Link key={k} role="tab" aria-selected={k === key} href={k === 'nuevo' ? '/coleccion' : `/coleccion?vista=${k}`} className="chip" style={{ display: 'inline-flex', alignItems: 'center' }}>{t.title}</Link>
          ))}
          <p className="label muted" style={{ margin: '0 0 0 auto', alignSelf: 'center' }}>{v.note}</p>
        </div>
        <div className="products">
          {products.filter((p) => p.type === key).map((p) => <ProductCard key={p.slug} p={p} showTag />)}
        </div>
      </section>
      <Footer />
    </main>
  );
}
