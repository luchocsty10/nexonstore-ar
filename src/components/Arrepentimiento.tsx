"use client";
import { useState } from "react";
import { store } from "@/data/store";

export default function Arrepentimiento() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [ref, setRef] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const referencia = "ARR-" + Date.now().toString(36).toUpperCase();
    const data = new URLSearchParams();
    new FormData(form).forEach((v, k) => data.append(k, String(v)));
    data.set("form-name", "arrepentimiento");
    data.set("referencia", referencia);
    setState("sending");
    try {
      const res = await fetch("/__forms.html", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: data.toString() });
      if (!res.ok) throw new Error("fallo");
      setRef(referencia); setState("ok"); form.reset();
    } catch { setState("error"); }
  }

  if (state === "ok") {
    return <div className="ship-box" role="status"><p><strong>Recibimos tu solicitud.</strong> Tu número de referencia es <b>{ref}</b>. Guardalo: te vamos a contactar para coordinar la devolución.</p></div>;
  }
  return (
    <form className="fields" onSubmit={submit}>
      <input name="nombre" placeholder="Nombre y apellido" required />
      <input name="email" type="email" placeholder="Email" required />
      <input name="telefono" type="tel" placeholder="Teléfono (opcional)" />
      <input name="pedido" placeholder="Producto comprado" required />
      <input name="recepcion" type="date" required aria-label="Fecha en que recibiste el producto" />
      <textarea name="comentarios" placeholder="Comentarios (opcional)" rows={3} />
      <button type="submit" className="buy" disabled={state === "sending"}>{state === "sending" ? "Enviando…" : "Enviar solicitud"}</button>
      {state === "error" && (
        <p>No pudimos enviar el formulario. Escribinos por {store.whatsapp ? <a href={`https://wa.me/${store.whatsapp}`}>WhatsApp</a> : "email"} y lo registramos.</p>
      )}
    </form>
  );
}
