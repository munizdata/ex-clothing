import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Icon from '@/components/Icons';
export const metadata={title:'Sobre EX'};
const sections=[
  ['La prenda','Queremos fabricar en España, con algodón ecológico. Empezamos con una colección corta que sigue el recorrido de una noche en la ciudad.','Ver Nocturna','/coleccion'],
  ['El dibujo','Puedes proponer un diseño. El equipo de EX elige las piezas de cada colección y acuerda con sus autores cómo participarán en los beneficios.','Probar el estudio','/tu-idea'],
  ['El armario','En EX decides si quieres tener un perfil público y qué prendas o fotos mostrar. Puedes seguir a otras personas sin exponer tus compras.','Conocer a la comunidad','/comunidad'],
  ['La segunda vida','Cuando una prenda ya no encaje contigo, podrás ofrecerla en un mercado reservado a ropa EX. El siguiente capítulo lo escribe quien se la lleva.','Explorar segunda mano','/segunda-vida']
];
export default function About(){return <main><Header/>
  <div className="workshop"><img src="/img/EX-12.jpg" alt="Taller de serigrafía"/><div><p className="kicker">Sobre EX</p><h1>Lo que fuiste<br/>no es <i>lo que serás.</i></h1></div></div>
  <section className="section essays">{sections.map(([title,text,cta,url])=><article key={url}><h2>{title}</h2><p>{text}</p><Link className="line" href={url}>{cta}<Icon name="up" size={17}/></Link></article>)}</section>
  <Footer/></main>}
