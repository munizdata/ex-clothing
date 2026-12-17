'use client';
import { useRef, useEffect } from 'react';
import Icon from './Icons';
export default function Dialog({label, close, children, variant=''}) {
  const ref = useRef(null);
  useEffect(()=>{
    const dialog=ref.current;
    dialog.showModal();
    return ()=>dialog.close();
  },[]);
  return <dialog ref={ref} aria-label={label} className={variant} onCancel={close}
    onClick={e=>{if(e.target===ref.current) close()}}>
    <div className="dialogBody">
      <button onClick={close} className="icon dismiss" aria-label="Cerrar"><Icon name="close"/></button>
      {children}
    </div>
  </dialog>;
}

