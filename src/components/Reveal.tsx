"use client";
import { useEffect } from "react";

// Animaciones al hacer scroll: aparición escalonada, barra de progreso,
// leve parallax en la portada y encabezado que se compacta.
export default function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    root.classList.add("js");
    const els = Array.from(document.querySelectorAll<HTMLElement>(".section, .category, .card, .trust div, .steps li, .info details"));
    const done = (ev: Event) => {
      if (ev.target === ev.currentTarget) (ev.currentTarget as HTMLElement).classList.remove("rv", "in");
    };
    els.forEach((el) => {
      const i = Array.prototype.indexOf.call(el.parentElement?.children ?? [], el);
      el.style.setProperty("--d", `${Math.min(i, 5) * 70}ms`);
      el.classList.add("rv"); el.addEventListener("transitionend", done); io.observe(el);
    });
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = scrollY, max = root.scrollHeight - innerHeight;
        root.style.setProperty("--sy", String(Math.min(y, 800)));
        root.style.setProperty("--p", String(max > 0 ? Math.min(y / max, 1) : 0));
        document.querySelector(".header")?.classList.toggle("scrolled", y > 24);
      });
    };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
    return () => {
      io.disconnect(); cancelAnimationFrame(raf); removeEventListener("scroll", onScroll);
      root.classList.remove("js");
      els.forEach((el) => { el.removeEventListener("transitionend", done); el.classList.remove("rv", "in"); });
    };
  }, []);
  return null;
}
