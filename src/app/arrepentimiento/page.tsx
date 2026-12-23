import type { Metadata } from "next";
import Arrepentimiento from "@/components/Arrepentimiento";
import Legal from "@/components/Legal";

export const metadata: Metadata = { title: "Botón de arrepentimiento | NEXON STORE" };

export default function Page() {
  return (
    <Legal title="Botón de arrepentimiento">
      <p>Si compraste a distancia, podés revocar tu compra dentro de los 10 días corridos de recibido el producto. Completá el formulario y te contactamos para coordinar la devolución. El producto debe estar en perfecto estado y con su embalaje original.</p>
      <Arrepentimiento />
    </Legal>
  );
}
