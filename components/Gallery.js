'use client';
import {useState} from 'react';
import {photo} from '@/lib/data';
import Dialog from './Dialog';
import Icon from './Icons';
export default function Gallery({p}) {
  const [open,set]=useState(false);
  const img=<img src={photo(p.image)} alt={p.alt}/>;
  return <div className="gallery">
    <button aria-label="Ampliar foto" onClick={()=>set(true)}>{img}<span className="icon"><Icon name="zoom"/></span></button>
    {open && <Dialog variant="zoom" label={p.name} close={()=>set(false)}>{img}</Dialog>}
  </div>;
}
