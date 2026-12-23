import type { ReactNode } from "react";

export default function Legal({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="legal-wrap">
      <p className="legal-top"><a href="/">← Volver a la tienda</a></p>
      <article className="legal">
        <h1>{title}</h1>
        <p className="muted">Última actualización: diciembre de 2026</p>
        {children}
      </article>
    </div>
  );
}
