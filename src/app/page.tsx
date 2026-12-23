import Reveal from "@/components/Reveal";
import { Announcement, Hero } from "@/components/Seasonal";
import Shop from "@/components/Shop";
import ShippingEstimator from "@/components/ShippingEstimator";
import { products } from "@/data/products";
import { store } from "@/data/store";

const trust = [
  ["Compra simple", "Armá tu carrito y enviá el pedido en un paso."],
  ["Atención personalizada", "Te respondemos por WhatsApp antes y después de comprar."],
  ["Información verificada", "Fotos, stock y precios finales cargados por NEXON."],
];
const steps = ["Elegí tus productos y agregalos al carrito.", "Enviá el pedido por WhatsApp con un toque.", "Coordinamos pago y entrega con vos."];
const info: [string, string][] = [
  ["Envíos", store.policies.envios], ["Medios de pago", store.policies.pagos],
  ["Garantía", store.policies.garantia], ["Cambios y devoluciones", store.policies.cambios],
];
const hasOffers = products.some((p) => !p.consult && p.oldPrice && p.oldPrice > p.price);
const xmasAtBuild = Date.now() < new Date(store.christmasEnds).getTime();
const wa = store.whatsapp ? `https://wa.me/${store.whatsapp}` : "";

export default function Home() {
  return (
    <main id="inicio">
      <Reveal />
      <Announcement initial={xmasAtBuild} hasOffers={hasOffers} />
      <Shop>
        <Hero initial={xmasAtBuild} hasOffers={hasOffers} />
        <section className="trust">{trust.map(([h, p]) => <div key={h}><strong>{h}</strong><p>{p}</p></div>)}</section>
      </Shop>
      <section className="section" id="envios">
        <div className="section-heading"><h2>Calculá tu envío</h2></div>
        <ShippingEstimator />
      </section>
      <section className="section">
        <div className="section-heading"><h2>Cómo comprar</h2></div>
        <ol className="steps">{steps.map((s) => <li key={s}>{s}</li>)}</ol>
      </section>
      <section className="section info" id="ayuda">
        <div className="section-heading"><h2>Ayuda e información de compra</h2></div>
        {info.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </section>
      <section className="section contact" id="contacto">
        <div className="section-heading"><h2>Contacto</h2></div>
        <p>
          {wa && <a href={wa}>WhatsApp</a>}{store.email && <a href={`mailto:${store.email}`}>{store.email}</a>}
          {store.instagram && <a href={store.instagram}>Instagram</a>}{store.hours && <span>{store.hours}</span>}
        </p>
      </section>
      {wa && <a className="wa" href={wa} aria-label="Escribinos por WhatsApp">WhatsApp</a>}
      <footer>
        <div><strong>NEXON</strong><p>Todo en un solo lugar.</p>{store.legal && <small>{store.legal}</small>}</div>
        <div><b>Tienda</b><a href="#destacados">Destacados</a><a href="#productos">Más productos</a><a href="#envios">Calcular envío</a></div>
        <div><b>Ayuda</b><a href="#ayuda">Información de compra</a><a href="#contacto">Contacto</a></div>
        <div><b>Legal</b>
          <a href="/terminos">Términos y condiciones</a><a href="/privacidad">Política de privacidad</a>
          <a href="/arrepentimiento">Botón de arrepentimiento</a>
          <a href="https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario" target="_blank" rel="noreferrer">Defensa del Consumidor</a>
        </div>
        <small className="copy">© {new Date().getFullYear()} NEXON STORE</small>
      </footer>
    </main>
  );
}
