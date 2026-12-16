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
        <Link href="/coleccion">Tienda</Link>
        <Link href="/segunda-vida">Segunda vida</Link>
        <Link href="/tu-idea">Creadores</Link>
        <Link href="/comunidad">Comunidad</Link>
      </nav>
      <button type="button" className="header__toggle" aria-expanded={open} aria-controls="menu-movil" onClick={() => setOpen(!open)}>
        {open ? 'Cerrar' : 'Menú'}
      </button>
      <Link href="/" className="logo" onClick={close}>EX</Link>
      <div className="header__nav">
        <Link href="/nosotros" className="header__desktop">Sobre EX</Link>
        <Link href="/bolsa">Bolsa ({items.length})</Link>
      </div>
      {open && (
        <nav id="menu-movil" aria-label="Menú" className="header__mobile">
          <Link href="/coleccion" onClick={close}>Tienda</Link>
          <Link href="/segunda-vida" onClick={close}>Segunda vida</Link>
          <Link href="/tu-idea" onClick={close}>Creadores</Link>
          <Link href="/comunidad" onClick={close}>Comunidad</Link>
          <Link href="/nosotros" onClick={close}>Sobre EX</Link>
          <Link href="/recogida" onClick={close}>Devolver</Link>
        </nav>
      )}
    </header>
  );
}
