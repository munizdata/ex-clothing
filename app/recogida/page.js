import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SimpleForm, { Field } from '@/components/SimpleForm';

export const metadata = { title: 'Recogida gratis · EX' };

const steps = [
  ['01', 'Pide la recogida', 'Rellena el formulario con las prendas EX que ya no usas.'],
  ['02', 'La recogemos gratis', 'Un mensajero pasa por tu casa. No pagas nada.'],
  ['03', 'Recibe saldo', 'Revisamos cada prenda y te damos saldo para tu próxima compra.'],
];

export default function Recogida() {
  return (
    <main>
      <Header />
      <section className="cover scrim" style={{ height: '62vh', minHeight: 420 }}>
        <img src="/img/EX-11.jpg" alt="Repartidor en bici recogiendo una bolsa en un portal de noche" />
        <h1 className="cover__text h-l">Devuélvenos tu EX.<br /><span className="it">La recogemos gratis.</span></h1>
      </section>
      <section className="section steps">
        {steps.map(([n, t, d]) => (
          <div key={n}><p className="label muted">{n}</p><h3 className="serif" style={{ margin: '8px 0', fontSize: 30 }}>{t}</h3><p>{d}</p></div>
        ))}
      </section>
      <section style={{ padding: '0 var(--pad)' }}>
        <SimpleForm submitLabel="Pedir recogida" doneText="Hecho. Te escribimos para fijar el día.">
          <Field id="nombre" label="Nombre" />
          <Field id="email" label="Email" type="email" />
          <Field id="direccion" label="Dirección" />
          <Field id="cp" label="Código postal" />
          <Field id="prendas" label="Número de prendas EX" type="number" />
        </SimpleForm>
      </section>
      <Footer />
    </main>
  );
}
