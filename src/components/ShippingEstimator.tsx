"use client";
import { useState, useSyncExternalStore } from "react";
import { store } from "@/data/store";
import { estimate, getCP, setCP, subscribeCP } from "@/lib/shipping";

const money = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });

export default function ShippingEstimator({ compact = false }: { compact?: boolean }) {
  const saved = useSyncExternalStore(subscribeCP, getCP, () => "");
  const [text, setText] = useState<string | null>(null);
  const e = estimate(saved);
  const ask = store.whatsapp && e.status === "quote"
    ? `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(`Hola NEXON, quiero cotizar un envío al código postal ${e.cp}.`)}`
    : "";
  return (
    <div className={compact ? "ship-box compact" : "ship-box"}>
      <form onSubmit={(ev) => { ev.preventDefault(); setCP(text ?? saved); }}>
        <label htmlFor={compact ? "cp-cart" : "cp"}>Código postal</label>
        <input id={compact ? "cp-cart" : "cp"} inputMode="numeric" autoComplete="postal-code" maxLength={8} placeholder="Ej.: 2200" value={text ?? saved} onChange={(ev) => setText(ev.target.value)} />
        <button type="submit">Calcular envío</button>
      </form>
      <div role="status" aria-live="polite">
        {e.status === "invalid" && <p>Ingresá un código postal válido de 4 números (ej.: 2200).</p>}
        {e.status === "free" && <p><strong>¡Envío gratis a tu zona!</strong> (CP {e.cp})</p>}
        {e.status === "paid" && (
          <p><strong>Costo estimado de envío (CP {e.cp}):</strong> {e.options.map((o) => `${o.carrier} ${money.format(o.price)}`).join(" · ")}. El valor final te lo confirmamos por WhatsApp antes de despachar.</p>
        )}
        {e.status === "quote" && (
          <p>Tu zona (CP {e.cp}) se envía por Andreani o Vía Cargo con costo adicional. El valor exacto depende del destino y del paquete: te lo cotizamos por WhatsApp.{" "}
            {ask && <a href={ask} target="_blank" rel="noreferrer">Cotizar por WhatsApp</a>}</p>
        )}
      </div>
    </div>
  );
}
