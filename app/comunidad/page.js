import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {Feed} from '@/components/Community';
export const metadata={title:'Comunidad · EX'};
export default function Community(){
  return <main><Header/><section className="section">
    <p className="kicker">Comunidad EX</p><h1>EX en la calle</h1>
    <p className="muted">Perfiles de ejemplo. Tus comentarios, «me gusta» y perfiles seguidos se quedan en este navegador.</p>
    <Feed/>
  </section><Footer/></main>;
}
