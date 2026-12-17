import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Studio from '@/components/Studio';
export const metadata={title:'Estudio EX · Creadores'};
export default function Creators(){return <main><Header/><Studio/>
  <div className="workshop"><img src="/img/EX-13.jpg" alt="Ilustración digital de un diseño para EX"/><div>
    <p className="kicker">Creadores</p><h2>Si lo elegimos,<br/><i>participas en los beneficios.</i></h2>
    <p>EX seleccionará los diseños de cada colección. El porcentaje y las condiciones se acordarán con cada autor antes de fabricar la prenda.</p>
  </div></div><Footer/></main>}
