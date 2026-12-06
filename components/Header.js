'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useBag } from './BagProvider';

export default function Header({ overlay = false }) {
  const { items } = useBag();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className={overlay ? 'header header--overlay' : 'header'}>
      <nav aria-label="Principal" className="header__nav header__desktop">
        <Link href="/coleccion">Nuevo</Link>
        <Link href="/coleccion?vista=segunda-vida">Segunda vida</Link>
        <Link href="/tu-idea">Tu idea</Link>
      </nav>
      <button type="button" className="header__toggle" aria-expanded={open} aria-controls="menu-movil" onClick={() => setOpen(!open)}>
        {open ? 'Cerrar' : 'Menú'}
      </button>
      <Link href="/" className="logo" onClick={close}>EX</Link>
      <div className="header__nav">
        <Link href="/recogida" className="header__desktop">Devolver</Link>
        <Link href="/bolsa">Bolsa ({items.length})</Link>
      </div>
      {open && (
        <nav id="menu-movil" aria-label="Menú" className="header__mobile">
          <Link href="/coleccion" onClick={close}>Nuevo</Link>
          <Link href="/coleccion?vista=segunda-vida" onClick={close}>Segunda vida</Link>
          <Link href="/tu-idea" onClick={close}>Tu idea</Link>
          <Link href="/recogida" onClick={close}>Devolver</Link>
        </nav>
      )}
    </header>
  );
}
