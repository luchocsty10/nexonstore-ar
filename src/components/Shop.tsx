"use client";

import Image from "next/image";
import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import Countdown from "@/components/Countdown";
import ShippingEstimator from "@/components/ShippingEstimator";
import { estimate, getCP, shippingLines, subscribeCP } from "@/lib/shipping";
import { products, type Product } from "@/data/products";
import { categories, store } from "@/data/store";

type Cart = Record<string, number>;

const KEY = "nexon-cart";
const money = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });

let memory = "{}";
const listeners = new Set<() => void>();
function read() {
  try { return localStorage.getItem(KEY) ?? memory; } catch { return memory; }
}
function write(cart: Cart) {
  memory = JSON.stringify(cart);
  try { localStorage.setItem(KEY, memory); } catch {}
  listeners.forEach((l) => l());
}
function subscribe(l: () => void) {
  listeners.add(l);
  window.addEventListener("storage", l);
  return () => { listeners.delete(l); window.removeEventListener("storage", l); };
}
function parse(raw: string): Cart {
  try { return JSON.parse(raw) ?? {}; } catch { return {}; }
}

export default function Shop({ children }: { children: React.ReactNode }) {
  const raw = useSyncExternalStore(subscribe, read, () => "{}");
  const cart = useMemo(() => parse(raw), [raw]);
  const [category, setCategory] = useState("Todos");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("");
  const [sel, setSel] = useState<Product | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const est = estimate(useSyncExternalStore(subscribeCP, getCP, () => ""));

  const lines = products
    .map((p) => ({ ...p, qty: Math.min(cart[p.id] ?? 0, p.stock ?? Infinity) }))
    .filter((l) => l.qty > 0);
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const total = lines.reduce((n, l) => n + l.qty * l.price, 0);

  const highlights = products.filter((p) => p.featured).slice(0, 4);
  const active = category !== "Todos" || query.trim() !== "";
  const visible = products.filter(
    (p) =>
      (category === "Todos" || (category === "Destacados" ? p.featured : category === "Ofertas" ? !!p.oldPrice && p.oldPrice > p.price : p.category === category)) &&
      p.name.toLowerCase().includes(query.trim().toLowerCase()) &&
      (active || !highlights.includes(p)),
  );

  if (sort) visible.sort((a, b) => (sort === "asc" ? key(a, true) - key(b, true) : key(b, false) - key(a, false)));
  const offers = products.filter((p) => p.oldPrice && p.oldPrice > p.price);

  const key = (p: Product, asc: boolean) => (p.consult ? (asc ? 1e12 : -1) : p.price);
  const ask = (p: Product) => `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(`Hola NEXON, quiero consultar el precio y la disponibilidad de ${p.name}.`)}`;

  const setQty = (id: string, qty: number) => write({ ...cart, [id]: Math.max(0, qty) });
  const order = [
    "Hola NEXON, quiero hacer este pedido:",
    ...lines.map((l) => `${l.qty} x ${l.name}: ${money.format(l.qty * l.price)}`),
    `Total: ${money.format(total)}`,
    ...shippingLines(est),
  ].join("\n");

  const card = (p: Product, star = false) => {
    const inCart = cart[p.id] ?? 0, max = p.stock ?? Infinity;
    const off = !p.consult && p.oldPrice && p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
    return (
      <article key={p.id} className="card">
        <div className="card-img" onClick={() => setSel(p)}>
          {p.image ? <Image src={p.image} alt={p.name} width={600} height={600} /> : <div className="ph" aria-hidden="true">N</div>}
          {off > 0 && <em className="badge">-{off}%</em>}
          {star && <em className="badge star">Destacado</em>}
        </div>
        <h3><button className="plain" onClick={() => setSel(p)}>{p.name}</button></h3>
        {p.consult
          ? <p className="price">Consultar precio y disponibilidad</p>
          : <p className="price">{money.format(p.price)}{off > 0 && <s>{money.format(p.oldPrice!)}</s>}</p>}
        {p.consult ? (
          store.whatsapp
            ? <a className="consult" href={ask(p)} target="_blank" rel="noreferrer">Consultar por WhatsApp</a>
            : <button disabled>Consultar por WhatsApp</button>
        ) : (
          <button disabled={inCart >= max} onClick={() => setQty(p.id, inCart + 1)}>
            {p.stock !== undefined && p.stock < 1 ? "Sin stock" : inCart >= max ? "Máximo en el carrito" : "Agregar al carrito"}
          </button>
        )}
      </article>
    );
  };

  function choose(c: string) {
    setCategory(c);
    document.getElementById("productos")?.scrollIntoView();
  }

  return (
    <>
      <header className="header">
        <a className="brand" href="#inicio" aria-label="NEXON inicio">
          <Image src="/logo/nexon-wordmark.png" alt="NEXON" width={589} height={69} priority />
        </a>
        <nav aria-label="Navegación principal">
          {offers.length > 0 && <a href="#ofertas">Ofertas</a>}<a href="#productos">Productos</a><a href="#categorias">Categorías</a><a href="#ayuda">Ayuda</a>
        </nav>
        <button className="cart" onClick={() => dialog.current?.showModal()}>Carrito <span>{count}</span></button>
      </header>

      {children}

      {highlights.length > 0 && (
        <section className="section featured" id="destacados">
          <div className="section-heading"><h2>Productos destacados</h2></div>
          <div className="product-grid">{highlights.map((p) => card(p, true))}</div>
        </section>
      )}

      <section className="section" id="categorias">
        <div className="section-heading"><h2>Encontrá tu categoría</h2></div>
        <div className="category-grid">
          {categories.map((c) => (
            <button className="category" key={c} onClick={() => choose(c)}><strong>{c}</strong><b aria-hidden="true">↗</b></button>
          ))}
        </div>
      </section>

      {offers.length > 0 && (
        <section className="section offers" id="ofertas">
          <div className="section-heading"><h2>Ofertas de Navidad</h2><Countdown /></div>
          <div className="product-grid">{offers.map((p) => card(p))}</div>
        </section>
      )}

      <section className="section products" id="productos">
        <div className="section-heading"><h2>Más productos</h2></div>
        {products.length > 0 && (
          <div className="filters">
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar producto" aria-label="Buscar producto" />
            {["Todos", ...(offers.length ? ["Ofertas"] : []), ...categories].map((c) => (
              <button key={c} aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>
            ))}
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Ordenar">
              <option value="">Ordenar</option><option value="asc">Menor precio</option><option value="desc">Mayor precio</option>
            </select>
          </div>
        )}
        {visible.length > 0 ? (
          <div className="product-grid">
            {visible.map((p) => card(p))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>{products.length ? "No encontramos productos." : "Estamos preparando el catálogo."}</h3>
            <p>{products.length ? "Probá con otra búsqueda o categoría." : "Pronto vas a ver los productos con fotos, disponibilidad y precios finales."}</p>
          </div>
        )}
      </section>

      {sel && (
        <dialog className="detail" aria-label={sel.name} ref={(d) => { if (d && !d.open) d.showModal(); }} onClose={() => setSel(null)}>
          <button className="x" onClick={(e) => e.currentTarget.closest("dialog")?.close()}>Cerrar</button>
          <div className="detail-body">
            {sel.image ? <Image src={sel.image} alt={sel.name} width={600} height={600} /> : <div className="ph" aria-hidden="true">N</div>}
            <div>
              {sel.brand && <p className="muted">{sel.brand}</p>}
              <h2>{sel.name}</h2>
              {sel.consult ? <p className="price">Consultar precio y disponibilidad</p> : <p className="price">{money.format(sel.price)}{sel.oldPrice && sel.oldPrice > sel.price && <s>{money.format(sel.oldPrice)}</s>}</p>}
              {sel.description && <p>{sel.description}</p>}
              {sel.specs?.length ? <ul>{sel.specs.map((s) => <li key={s}>{s}</li>)}</ul> : null}
              {sel.stock !== undefined && <p className="muted">{sel.stock > 0 ? `Disponibles: ${sel.stock}` : "Sin stock"}</p>}
              {sel.consult
                ? (store.whatsapp ? <a className="buy" href={ask(sel)} target="_blank" rel="noreferrer">Consultar por WhatsApp</a> : <button className="buy" disabled>Consultar por WhatsApp</button>)
                : <button className="buy" disabled={(cart[sel.id] ?? 0) >= (sel.stock ?? Infinity)} onClick={() => setQty(sel.id, (cart[sel.id] ?? 0) + 1)}>Agregar al carrito</button>}
            </div>
          </div>
        </dialog>
      )}

      <dialog ref={dialog} className="drawer" aria-label="Carrito">
        <div className="drawer-head"><h2>Tu carrito</h2><button onClick={() => dialog.current?.close()}>Cerrar</button></div>
        {lines.length === 0 ? <p>Todavía no agregaste productos.</p> : (
          <>
            {lines.map((l) => (
              <div className="line" key={l.id}>
                <span>{l.name}<br />{money.format(l.price)}</span>
                <button aria-label={`Quitar uno de ${l.name}`} onClick={() => setQty(l.id, l.qty - 1)}>−</button>
                {l.qty}
                <button aria-label={`Agregar uno de ${l.name}`} disabled={l.qty >= (l.stock ?? Infinity)} onClick={() => setQty(l.id, l.qty + 1)}>+</button>
              </div>
            ))}
            <p><strong>Total: {money.format(total)}</strong></p>
            <ShippingEstimator compact />
            {store.whatsapp
              ? <a className="order" href={`https://wa.me/${store.whatsapp}?text=${encodeURIComponent(order)}`} target="_blank" rel="noreferrer">Enviar pedido por WhatsApp</a>
              : <p>Los pedidos todavía no están habilitados.</p>}
          </>
        )}
      </dialog>
    </>
  );
}
