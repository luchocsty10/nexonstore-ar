import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { store } from "@/data/store";

export const metadata: Metadata = { title: "Política de privacidad | NEXON STORE" };

export default function Privacidad() {
  return (
    <Legal title="Política de privacidad">
      <h2>Qué datos tratamos</h2>
      <p>Solo los que vos nos das: los datos que compartís por WhatsApp para coordinar tu pedido (por ejemplo nombre, teléfono y dirección de entrega) y los que completás en el formulario del botón de arrepentimiento. Usamos esos datos únicamente para gestionar tu compra, el envío, la garantía y los reclamos.</p>
      <h2>Lo que se guarda en tu navegador</h2>
      <p>Tu carrito y el código postal que ingresás en el estimador de envío se guardan en tu propio dispositivo para que no los pierdas. No se envían a ningún servidor y podés borrarlos limpiando los datos del sitio. No usamos cookies de publicidad ni de seguimiento.</p>
      <h2>Terceros</h2>
      <p>El sitio está alojado en Netlify, que puede registrar datos técnicos de la visita (como la dirección IP) para el funcionamiento y la seguridad del servicio. Los pedidos se coordinan por WhatsApp, y nuestro perfil de Instagram es una plataforma de terceros: cada una tiene sus propias políticas. No vendemos ni cedemos tus datos.</p>
      <h2>Tus derechos</h2>
      <p>Podés pedir acceso, rectificación o supresión de tus datos escribiendo a {store.email || "nuestro WhatsApp"}. El titular de los datos personales tiene la facultad de ejercer el derecho de acceso en forma gratuita a intervalos no inferiores a seis meses, salvo que se acredite un interés legítimo (Ley 25.326, art. 14, inc. 3). La Agencia de Acceso a la Información Pública, en su carácter de órgano de control de la Ley 25.326, tiene la atribución de atender las denuncias y reclamos que se interpongan con relación al incumplimiento de las normas sobre protección de datos personales.</p>
    </Legal>
  );
}
