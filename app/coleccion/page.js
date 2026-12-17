import {redirect} from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Catalog from '@/components/Catalog';
import Icon from '@/components/Icons';
export const metadata={title:'Nocturna · Tienda EX'};
export default async function Shop({searchParams}){
  if((await searchParams).vista==='segunda-vida') redirect('/segunda-vida');
  return <main><Header/><section className="section">
    <p className="kicker">Colección 01 · Precios de muestra</p>
    <div className="bar"><h1>Nocturna</h1><Link className="line" href="/segunda-vida">Segunda vida <Icon name="up" size={16}/></Link></div>
    <Catalog/>
  </section><Footer/></main>;
}
