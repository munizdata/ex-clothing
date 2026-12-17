'use client';
import {useState} from 'react';
import {products,findProduct,sizes,photo,money} from '@/lib/data';
import {useBag} from './BagProvider';
import Dialog from './Dialog';
import Icon from './Icons';
export default function Sell(){
  const {listing,patch}=useBag();
  const [open,set]=useState(false);
  const [draft,edit]=useState({});
  const change=e=>edit({...draft,[e.target.name]:e.target.value});
  function start(){
    edit(listing||{slug:products[0].slug,size:'M',condition:'Muy buen estado',price:'',description:''});
    set(true);
  }
  return <div className="sell">
    <button className="btn" onClick={start}>{listing?'Editar borrador':'Vender mi EX'}<Icon name="plus" size={17}/></button>
    {listing && <div className="draft" role="status">
      <img src={photo(findProduct(listing.slug).image)} alt=""/>
      <div><small>Borrador privado · Sin publicar</small>
        <p>{findProduct(listing.slug).name} · {listing.size} · {money(listing.price)}</p>
        <small>{listing.condition} · {listing.description}</small>
        <button className="line" onClick={()=>patch({listing:null})}>Eliminar borrador</button>
      </div>
    </div>}
    {open && <Dialog close={()=>set(false)} label="Anuncio de segunda mano">
      <h2>Vender mi EX</h2><p>Prepara un anuncio de prueba. Solo tú lo verás en este navegador.</p>
      <form className="stack" onSubmit={e=>{e.preventDefault();patch({listing:draft});set(false)}}>
        <label>Prenda EX<select name="slug" value={draft.slug} onChange={change}>{products.filter(p=>!p.size).map(p=><option key={p.slug} value={p.slug}>{p.name} · {p.color}</option>)}</select></label>
        <label>Talla<select name="size" value={draft.size} onChange={change}>{sizes.map(s=><option key={s}>{s}</option>)}</select></label>
        <label>Estado<select name="condition" value={draft.condition} onChange={change}>{['Como nueva','Muy buen estado','Usada','Reparada'].map(s=><option key={s}>{s}</option>)}</select></label>
        <label>Precio en euros<input name="price" type="number" min="1" max="9999" step="1" required value={draft.price} onChange={change}/></label>
        <label>Detalles de uso<textarea name="description" rows={3} maxLength="300" placeholder="Desgaste, arreglos, cómo te queda…" value={draft.description} onChange={change}/></label>
        <button className="btn">Guardar borrador</button>
      </form>
    </Dialog>}
  </div>;
}
