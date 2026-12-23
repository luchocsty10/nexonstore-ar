"use client";
import Image from "next/image";
import { useSyncExternalStore } from "react";
import Countdown from "@/components/Countdown";
import Garland from "@/components/Garland";
import Tree from "@/components/Tree";
import { store } from "@/data/store";

// Hasta el fin de Navidad se ve la portada navideña; después vuelve sola a la versión normal.
const end = new Date(store.christmasEnds).getTime();
const subscribe = (cb: () => void) => { const id = setInterval(cb, 30000); return () => clearInterval(id); };
function useChristmas(initial: boolean) {
  return useSyncExternalStore(subscribe, () => Date.now() < end, () => initial);
}

export function Announcement({ initial, hasOffers }: { initial: boolean; hasOffers: boolean }) {
  const xmas = useChristmas(initial);
  const text = xmas
    ? `${hasOffers ? "Ofertas de Navidad" : "Especial Navidad"} ✦ Productos seleccionados ✦ Hacé tu pedido por WhatsApp ✦ Tecnología para regalar ✦ `
    : "Todo en un solo lugar ✦ Envío gratis en zonas cercanas ✦ Envíos por Andreani y Vía Cargo ✦ Pedí por WhatsApp ✦ ";
  return <div className="announcement"><div className="marquee">{[0, 1].map((k) => <span key={k}>{text}</span>)}</div></div>;
}

export function Hero({ initial, hasOffers }: { initial: boolean; hasOffers: boolean }) {
  const xmas = useChristmas(initial);
  return (
    <section className={xmas ? "hero" : "hero plain"}>
      {xmas && <Garland />}
      {!xmas && <Image className="hero-bg" src="/portada.jpg" alt="" fill priority sizes="100vw" />}
      <div className="hero-grid">
        <div className="hero-text">
          <p className="pill">{xmas ? (hasOffers ? "Ofertas de Navidad" : "Especial Navidad") : "NEXON STORE"}</p>
          <h1>{xmas ? "Regalá tecnología esta Navidad." : "Todo en un solo lugar."}</h1>
          <p className="hero-copy">
            {xmas
              ? `Accesorios, audio y productos para todos los días${hasOffers ? ", con ofertas por tiempo limitado" : ""}.`
              : "Tecnología, gaming, herramientas y perfumes, con envío gratis en zonas cercanas."}
          </p>
          {xmas && hasOffers && <Countdown />}
          <div>
            <a className="primary-button" href={xmas && hasOffers ? "#ofertas" : "#destacados"}>{xmas && hasOffers ? "Ver ofertas" : "Ver productos"}</a>
            <a className="ghost-button" href="#envios">Calcular envío</a>
          </div>
        </div>
        {xmas && <Tree />}
      </div>
    </section>
  );
}
