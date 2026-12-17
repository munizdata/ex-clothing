import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Catalog from '@/components/Catalog';
export const metadata={title:'Favoritos · EX'};
export default function Favorites(){
  return <main><Header/><section className="section"><p className="kicker">En este navegador</p><h1>Favoritos</h1><Catalog mode="saved"/></section><Footer/></main>;
}
