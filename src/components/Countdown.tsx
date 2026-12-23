"use client";
import { useEffect, useState } from "react";
import { store } from "@/data/store";

export default function Countdown() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, new Date(store.offerEnds).getTime() - Date.now()));
    const id = setInterval(tick, 1000), first = setTimeout(tick, 0);
    return () => { clearInterval(id); clearTimeout(first); };
  }, []);
  if (left === null) return <div className="countdown" aria-hidden="true" />;
  if (left === 0) return null;
  const p = (n: number) => String(n).padStart(2, "0");
  const s = Math.floor(left / 1000);
  const parts: [string, string][] = [[String(Math.floor(s / 86400)), "días"], [p(Math.floor(s / 3600) % 24), "horas"], [p(Math.floor(s / 60) % 60), "min"], [p(s % 60), "seg"]];
  return <div className="countdown" role="timer" aria-label="Tiempo restante de las ofertas">{parts.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div>;
}
