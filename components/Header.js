'use client';
import Link from 'next/link';
import { useBag } from './BagProvider';

export default function Header({ overlay = false }) {
  const { items } = useBag();
  return (
    <header className={overlay ? 'header header--overlay' : 'header'}>
      <nav aria-label="Principal" className="header__nav">
        <Link href="/coleccion">Nuevo</Link>
        <Link href="/coleccion?vista=segunda-vida">Segunda vida</Link>
        <Link href="/tu-idea">Tu idea</Link>
      </nav>
      <Link href="/" className="logo">EX</Link>
      <div className="header__nav">
        <Link href="/recogida">Devolver</Link>
        <Link href="/bolsa">Bolsa ({items.length})</Link>
      </div>
    </header>
  );
}
