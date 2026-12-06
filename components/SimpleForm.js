'use client';
import { useState } from 'react';

// Formulario de maqueta: aún no envía datos a ningún sitio.
export default function SimpleForm({ children, submitLabel, doneText }) {
  const [sent, setSent] = useState(false);
  if (sent) return <p className="h-m">{doneText}</p>;
  return (
    <form className="form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      {children}
      <div className="form__full"><button type="submit" className="btn">{submitLabel}</button></div>
    </form>
  );
}

export function Field({ id, label, type = 'text', full = false }) {
  return (
    <div className={full ? 'fieldset form__full' : 'fieldset'}>
      <label htmlFor={id} className="label">{label}</label>
      <input id={id} name={id} type={type} required className="field" />
    </div>
  );
}
