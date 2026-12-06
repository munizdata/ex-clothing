'use client';
import { useState } from 'react';

export default function Newsletter() {
  const [done, setDone] = useState(false);
  return (
    <form className="newsletter" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
      <label htmlFor="mail" className="newsletter__label">Cambia con nosotros</label>
      <input id="mail" type="email" required placeholder="Email" className="field" />
      <button type="submit" className="btn">{done ? 'Hecho' : 'Apuntarme'}</button>
    </form>
  );
}
