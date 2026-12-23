import { store } from "../data/store";

export type Estimate =
  | { status: "empty" }
  | { status: "invalid" }
  | { status: "free"; cp: string; label: string }
  | { status: "paid"; cp: string; options: { carrier: string; price: number }[] }
  | { status: "quote"; cp: string };

type Config = typeof store.shipping;

export function parseCP(v: string): number | null {
  const m = v.trim().toUpperCase().replace(/\s/g, "").match(/^[A-Z]?(\d{4})(?:[A-Z]{3})?$/);
  if (!m) return null;
  const n = Number(m[1]);
  return n >= 1000 && n <= 9499 ? n : null;
}

export function estimate(v: string, cfg: Config = store.shipping): Estimate {
  if (!v.trim()) return { status: "empty" };
  const n = parseCP(v);
  if (n === null) return { status: "invalid" };
  const cp = String(n);
  const free = cfg.free.find((z) => n >= z.from && n <= z.to);
  if (free) return { status: "free", cp, label: free.label };
  const options = cfg.paid.filter((z) => n >= z.from && n <= z.to).map(({ carrier, price }) => ({ carrier, price }));
  return options.length ? { status: "paid", cp, options } : { status: "quote", cp };
}

export function shippingLines(e: Estimate): string[] {
  if (e.status === "free") return [`Código postal: ${e.cp}`, "Envío: gratis"];
  if (e.status === "paid") return [`Código postal: ${e.cp}`, "Envío: " + e.options.map((o) => `${o.carrier} $${o.price}`).join(" / ") + " (estimado)"];
  if (e.status === "quote") return [`Código postal: ${e.cp}`, "Envío: a cotizar (Andreani / Vía Cargo)"];
  return [];
}

// Código postal guardado en el navegador, compartido entre el estimador y el carrito.
const KEY = "nexon-cp";
let memory = "";
const listeners = new Set<() => void>();
export function getCP() {
  try { return localStorage.getItem(KEY) ?? memory; } catch { return memory; }
}
export function setCP(v: string) {
  memory = v;
  try { localStorage.setItem(KEY, v); } catch {}
  listeners.forEach((l) => l());
}
export function subscribeCP(l: () => void) {
  listeners.add(l);
  window.addEventListener("storage", l);
  return () => { listeners.delete(l); window.removeEventListener("storage", l); };
}
