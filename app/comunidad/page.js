import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = { title: 'Comunidad · EX' };

export default function Community() {
  return <main><Header />
    <section className="mosaic">
      <div className="cover r1610" style={{flex:'2 1 540px',minWidth:0}}><img src="/img/EX-04.jpg" alt="Amigos en una escena urbana nocturna" /></div>
      <div className="panel" style={{flex:'1 1 320px'}}><p className="label muted">EX / Comunidad</p><h1 className="h-l">Más que ropa.<br/><span className="it">Tu forma de estar.</span></h1><p>Un espacio para compartir tu estilo, crear y dar una segunda vida a tus prendas EX.</p><Link className="btn" href="/comunidad/perfil">Explorar un perfil</Link></div>
    </section>
    <section className="section"><p className="label muted">Vista previa · comunidad en preparación</p><div className="steps">
      <div><h2 className="h-m">Tu armario</h2><p>Elige las prendas que quieres mostrar. Tus compras son privadas por defecto.</p></div>
      <div><h2 className="h-m">Tu mirada</h2><p>Comparte fotos y textos sobre tu estilo y la cultura EX.</p></div>
      <div><h2 className="h-m">Tu creación</h2><p>Propón diseños propios y participa en su éxito si los seleccionamos.</p><Link className="link-line label" href="/tu-idea">Descubrir</Link></div>
    </div></section><Footer /></main>;
}
