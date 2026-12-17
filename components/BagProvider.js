'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { findProduct, sizes } from '@/lib/data';

const Ctx = createContext(null);
const initial = {items:[], saved:[], hearts:[], following:[], comments:{}, listing:null, design:null};
const key = 'ex-nocturna-v1';
export function BagProvider({children}) {
  const [data,set] = useState(initial);
  const [ready,loaded] = useState(false);
  const [temporary,warn] = useState(false);
  useEffect(()=>{
    try {
      const d = JSON.parse(localStorage.getItem(key));
      if (d && ['items','saved','hearts','following'].every(k=>Array.isArray(d[k]))) {
        const items=d.items.filter(i=>findProduct(i.slug) && sizes.includes(i.size) && Number.isInteger(i.qty) && i.qty>0);
        set({...initial,...d,items});
      }
    } catch { warn(true); }
    loaded(true);
  },[]);
  useEffect(()=>{
    if(ready) try { localStorage.setItem(key,JSON.stringify(data)); warn(false); } catch { warn(true); }
  },[data,ready]);
  function patch(changes){ set(d=>({...d,...changes})); }
  function toggle(field,id){
    set(d=>({...d,[field]:d[field].includes(id)?d[field].filter(x=>x!==id):[...d[field],id]}));
  }
  function change(slug,size,delta) {
    const p=findProduct(slug);
    if(!p || !sizes.includes(size) || (p.size && size!==p.size)) return;
    set(d=>{
      const id=slug+'-'+size;
      const qty=Math.min(p.size ? 1 : 10,(d.items.find(i=>i.id===id)?.qty||0)+delta);
      const next=d.items.filter(i=>i.id!==id);
      if(qty>0) next.splice(Math.max(0,d.items.findIndex(i=>i.id===id)),0,{id,slug,size,qty});
      return {...d,items:next};
    });
  }
  return <Ctx.Provider value={{...data,patch,toggle,change,ready}}>
    {temporary && <div role="status" className="notice">Sin espacio para guardar. Los cambios solo estarán disponibles durante esta visita.</div>}
    {children}
  </Ctx.Provider>;
}
export const useBag=()=>useContext(Ctx);

