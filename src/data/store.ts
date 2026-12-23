import settings from "../../content/settings.json";
import { products } from "./products";

// Datos de la tienda: se editan desde el panel /admin (archivo content/settings.json).
export type Store = {
  whatsapp: string;
  email: string;
  instagram: string;
  hours: string;
  legal: string;
  owner: { name: string; cuit: string; address: string };
  christmasEnds: string;
  offerEnds: string;
  shipping: {
    free: { from: number; to: number; label: string }[];
    paid: { from: number; to: number; carrier: string; price: number }[];
  };
  policies: { envios: string; pagos: string; garantia: string; cambios: string };
};

export const store = settings as unknown as Store;

// Las categorías salen de los productos cargados.
export const categories = Array.from(new Set(products.map((p) => p.category)));
