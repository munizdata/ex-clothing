import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Catalog from '@/components/Catalog';
import Sell from '@/components/Sell';
export const metadata={title:'Segunda vida · EX'};
export default function Resale(){
  return <main><Header/><section className="section">
    <div className="resale">
      <div><p className="kicker">Segunda mano · Solo EX</p><h1>Segunda vida</h1>
        <p>Encuentra una prenda de otro armario o prepara un anuncio para la tuya. Cada pieza es única.</p>
        <Sell/>
      </div>
      <img src="/img/EX-09.jpg" alt="Una persona examina una chaqueta vaquera junto a un perchero"/>
    </div>
    <p className="muted">Anuncios y precios de muestra. La compraventa entre particulares aún no está disponible.</p>
    <Catalog mode="used"/>
  </section><Footer/></main>;
}
