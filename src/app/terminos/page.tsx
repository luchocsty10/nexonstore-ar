import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { store } from "@/data/store";

export const metadata: Metadata = { title: "Términos y condiciones | NEXON STORE" };

export default function Terminos() {
  const o = store.owner;
  return (
    <Legal title="Términos y condiciones">
      <h2>1. Quiénes somos</h2>
      <p>
        NEXON STORE es una tienda de venta de productos de tecnología y afines.
        {o.name && ` Titular: ${o.name}.`}{o.cuit && ` CUIT: ${o.cuit}.`}{o.address && ` Domicilio: ${o.address}.`}
        {store.email && ` Email: ${store.email}.`}{store.whatsapp && ` WhatsApp: +${store.whatsapp}.`}
      </p>
      <h2>2. Productos y precios</h2>
      <p>Los precios están expresados en pesos argentinos e incluyen impuestos, salvo indicación contraria. Los productos publicados están sujetos a stock. En los productos marcados como “Consultar” el precio y la disponibilidad se informan por WhatsApp. Las imágenes son ilustrativas. Las marcas y nombres mencionados pertenecen a sus titulares y se usan solo para identificar los productos.</p>
      <h2>3. Cómo se realiza la compra</h2>
      <p>El pedido se arma en el carrito y se envía por WhatsApp. La compra se concreta cuando NEXON confirma el stock, el precio, el medio de pago y el envío. Hasta esa confirmación, el pedido no obliga a ninguna de las partes.</p>
      <h2>4. Medios de pago</h2>
      <p>{store.policies.pagos}</p>
      <h2>5. Envíos</h2>
      <p>{store.policies.envios}</p>
      <h2>6. Garantía</h2>
      <p>{store.policies.garantia}</p>
      <h2>7. Cambios</h2>
      <p>{store.policies.cambios}</p>
      <h2>8. Derecho de arrepentimiento</h2>
      <p>En las compras realizadas a distancia podés revocar la compra, sin responsabilidad alguna, dentro de los 10 días corridos contados desde que recibís el producto o se celebra el contrato, lo último que ocurra (Ley 24.240, art. 34). Para hacerlo usá el <a href="/arrepentimiento">botón de arrepentimiento</a>. El producto debe devolverse en perfecto estado y con su embalaje original.</p>
      <h2>9. Defensa del Consumidor</h2>
      <p>Si tenés un reclamo que no pudimos resolver, podés presentarlo ante la autoridad de Defensa del Consumidor de tu jurisdicción o en <a href="https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario" target="_blank" rel="noreferrer">argentina.gob.ar/defensadelconsumidor</a>. Para consumidores es competente la justicia del domicilio real del consumidor.</p>
      <h2>10. Cambios en estos términos</h2>
      <p>Podemos actualizar estos términos. Se aplican los vigentes al momento de tu pedido.</p>
    </Legal>
  );
}
