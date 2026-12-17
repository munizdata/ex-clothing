import Link from 'next/link';
import {Mark} from './Icons';
import {nav} from '@/lib/data';
export default function Footer() {
  return <footer>
    <Link href="/" aria-label="EX · Inicio"><Mark/></Link>
    <nav aria-label="Pie de página">{nav.map(([url,name])=><Link href={url} key={url}>{name}</Link>)}<Link href="/favoritos">Favoritos</Link></nav>
    <small>Prototipo EX · Precios y perfiles de ejemplo. Sin pagos ni envíos. Los cambios se guardan en este navegador.</small>
  </footer>;
}
