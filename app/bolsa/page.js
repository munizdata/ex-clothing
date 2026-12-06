'use client';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useBag } from '@/components/BagProvider';
import { products } from '@/lib/data';

export default function Bolsa() {
  const { items, remove } = useBag();
  return (
    <main>
      <Header />
      <section style={{ padding: 'clamp(40px, 6vw, 80px) var(--pad)', display: 'flex', flexWrap: 'wrap', gap: 48 }}>
        <div style={{ flex: '3 1 520px', minWidth: 0 }}>
          <h1 className="h-l" style={{ marginBottom: 32 }}>Bolsa</h1>
          {items.length === 0 && <p style={{ fontSize: 18 }} className="muted">Tu bolsa está vacía. <Link href="/coleccion" style={{ textDecoration: 'underline' }}>Ver lo nuevo</Link></p>}
          {items.map((i) => {
            const p = products.find((x) => x.slug === i.slug);
            if (!p) return null;
            return (
              <div key={i.id} style={{ display: 'flex', gap: 20, padding: '20px 0', borderTop: '1px solid var(--line)' }}>
                <img src={p.img} alt={p.alt} className="r45" style={{ width: 120, objectFit: 'cover' }} />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <span style={{ fontSize: 15 }}>{p.name}</span>
                  <span className="muted" style={{ fontSize: 13 }}>{p.type === 'nuevo' ? 'Nuevo' : 'Segunda vida'}{i.size ? ` · talla ${i.size}` : ''}</span>
                  <span style={{ marginTop: 'auto', fontSize: 14 }}>[Precio]</span>
                </div>
                <button type="button" onClick={() => remove(i.id)} aria-label={`Quitar ${p.name}`} className="label muted" style={{ alignSelf: 'flex-start', minHeight: 44, padding: '0 12px', border: 0, background: 'transparent', cursor: 'pointer' }}>Quitar</button>
              </div>
            );
          })}
        </div>
        <aside style={{ flex: '1 1 300px', alignSelf: 'flex-start', background: '#161616', padding: 32, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}><span>Subtotal</span><span>[Precio]</span></div>
          <div className="muted" style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}><span>Envío</span><span>Se calcula al pagar</span></div>
          <button type="button" className="btn" disabled={items.length === 0} title="El pago se activará al conectar Shopify">Pagar</button>
          <p className="muted" style={{ margin: 0, fontSize: 12, lineHeight: 1.5 }}>Pago seguro con Shopify. Disponible muy pronto.</p>
        </aside>
      </section>
      <Footer />
    </main>
  );
}
