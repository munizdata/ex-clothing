import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SimpleForm, { Field } from '@/components/SimpleForm';

export const metadata = { title: 'Tu idea · EX' };

export default function TuIdea() {
  return (
    <main>
      <Header />
      <section className="mosaic">
        <div className="cover r1610" style={{ flex: '3 1 560px', minWidth: 0 }}>
          <img src="/img/EX-13.jpg" alt="Persona dibujando un diseño en una tableta de noche" />
        </div>
        <div style={{ flex: '2 1 340px', padding: 'clamp(28px, 4vw, 56px)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 20 }}>
          <p className="label muted" style={{ margin: 0 }}>Tu idea</p>
          <h1 className="h-l">Diséñala tú.<br /><span className="it">Si la hacemos, cobras.</span></h1>
          <p style={{ margin: 0, lineHeight: 1.6, color: 'var(--soft)', maxWidth: 420 }}>Si seleccionamos tu diseño, participarás económicamente en su éxito. Las condiciones y el porcentaje se definirán antes de aceptar cada colaboración.</p>
        </div>
      </section>
      <section className="section" style={{ paddingBottom: 0 }}>
        <p className="label muted">Formulario de muestra · los envíos aún no están habilitados.</p>
        <fieldset disabled style={{border:0,padding:0,margin:0}}><SimpleForm submitLabel="Enviar mi idea" doneText="Vista previa.">
          <Field id="nombre" label="Nombre" />
          <Field id="email" label="Email" type="email" />
          <div className="fieldset form__full">
            <label htmlFor="archivo" className="label">Tu diseño (PNG, SVG o PDF)</label>
            <input id="archivo" type="file" required accept=".png,.svg,.pdf" style={{ minHeight: 48, color: 'var(--fg)' }} />
          </div>
          <div className="fieldset form__full">
            <label htmlFor="desc" className="label">Qué cambia en tu diseño</label>
            <textarea id="desc" rows={3} className="field" />
          </div>
          <div className="form__full" style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <input id="bases" type="checkbox" required style={{ width: 22, height: 22, margin: 0, accentColor: 'var(--fg)' }} />
            <label htmlFor="bases" style={{ fontSize: 14, lineHeight: 1.5, color: 'var(--soft)' }}>Confirmo que el diseño es mío y original, sin marcas ni personajes de terceros, y acepto las <a href="#bases" style={{ textDecoration: 'underline' }}>bases</a>.</label>
          </div>
        </SimpleForm></fieldset>
      </section>
      <Footer />
    </main>
  );
}
