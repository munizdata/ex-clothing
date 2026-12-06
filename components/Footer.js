import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <Link href="/" className="footer__logo">EX</Link>
      <nav aria-label="Pie" className="footer__nav">
        <a href="#instagram">Instagram</a>
        <Link href="/recogida">Recogida</Link>
        <a href="#envios">Envíos</a>
        <a href="#legal">Legal</a>
      </nav>
    </footer>
  );
}
