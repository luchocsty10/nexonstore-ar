import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NEXON STORE | Tecnología y productos",
  description: "Tecnología, accesorios, gaming y más. Todo en un solo lugar. Pedí por WhatsApp.",
  openGraph: { title: "NEXON STORE", description: "Todo en un solo lugar.", locale: "es_AR", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es-AR"><body>{children}</body></html>;
}
