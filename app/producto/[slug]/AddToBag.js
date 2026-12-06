'use client';
import { useState } from 'react';
import { useBag } from '@/components/BagProvider';
import { sizes } from '@/lib/data';

export default function AddToBag({ slug, used }) {
  const { add } = useBag();
  const [size, setSize] = useState(used ? null : 'M');
  const [added, setAdded] = useState(false);
  return (
    <>
      {!used && (
        <div role="group" aria-label="Talla" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <span className="label muted">Talla</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {sizes.map((s) => (
              <button key={s} type="button" className="chip" aria-pressed={s === size} onClick={() => { setSize(s); setAdded(false); }}>{s}</button>
            ))}
          </div>
        </div>
      )}
      <button type="button" className="btn" style={{ width: '100%' }} onClick={() => { add(slug, size); setAdded(true); }}>
        {added ? `Añadida${size ? ' · talla ' + size : ''}` : 'Añadir a la bolsa'}
      </button>
    </>
  );
}
