import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AddToBag from './AddToBag';
import { products } from '@/lib/data';
import { socialMetadata } from '@/lib/social';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  return { title: `${p.name} · EX`, ...socialMetadata(p) };
}

export default async function Producto({ params }) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  const used = p.type === 'segunda-vida';
  return (
    <main>
      <Header />
      <section className="mosaic">
        <div style={{ flex: '3 1 600px', minWidth: 0, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 6 }}>
          <img src={p.img} alt={p.alt} className="r45" style={{ gridColumn: '1 / -1', width: '100%', objectFit: 'cover' }} />
          <img src="/img/EX-01.jpg" alt="Prenda EX puesta, de noche en la calle" className="r34 only-desktop" style={{ width: '100%', objectFit: 'cover' }} />
          <img src="/img/EX-04.jpg" alt="La serie de estampados EX en tres amigos" className="r34 only-desktop" style={{ width: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ flex: '2 1 360px', minWidth: 0, padding: 'clamp(24px, 4vw, 56px)', display: 'flex', flexDirection: 'column', gap: 28, alignSelf: 'flex-start', position: 'sticky', top: 0 }}>
          <Link href={used ? '/coleccion?vista=segunda-vida' : '/coleccion'} className="label muted tap">← {used ? 'Segunda vida' : 'Nuevo'}</Link>
          <div>
            <h1 className="h-l" style={{ fontSize: 'clamp(40px, 4vw, 64px)' }}>{p.name}</h1>
            <p style={{ margin: '12px 0 0', fontSize: 18 }}>[Precio]</p>
          </div>
          <p style={{ margin: 0, lineHeight: 1.6, color: 'var(--soft)', maxWidth: 440 }}>
            {used ? `Prenda EX de segunda mano. Estado: ${p.tag.toLowerCase()}.` : '[Una o dos frases sobre el diseño y lo que significa.]'}
          </p>
          <AddToBag slug={p.slug} used={used} />
          <div style={{ borderTop: '1px solid var(--line)' }}>
            <details><summary>Hecho aquí</summary><p>Se estampa bajo pedido en España cuando lo compras. Algodón grueso, corte amplio.</p></details>
            <details><summary>Envío y cambios</summary><p>Envío en [X] días laborables. Cambios y devoluciones en [X] días.</p></details>
            <details><summary>Cuando ya no la quieras</summary><p>Devuélvenosla y la recogemos gratis. Le damos una segunda vida y tú recibes saldo para tu próxima prenda.</p></details>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
