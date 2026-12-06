'use client';
import { createContext, useContext, useEffect, useState } from 'react';

const Ctx = createContext(null);

export function BagProvider({ children }) {
  const [items, setItems] = useState([]);
  useEffect(() => {
    try { setItems(JSON.parse(localStorage.getItem('ex-bag') || '[]')); } catch {}
  }, []);
  const save = (next) => { setItems(next); localStorage.setItem('ex-bag', JSON.stringify(next)); };
  const add = (slug, size) => save([...items, { id: Date.now(), slug, size }]);
  const remove = (id) => save(items.filter((i) => i.id !== id));
  return <Ctx.Provider value={{ items, add, remove }}>{children}</Ctx.Provider>;
}

export const useBag = () => useContext(Ctx);
