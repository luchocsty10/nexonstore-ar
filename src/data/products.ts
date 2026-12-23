import data from "../../content/products.json";

export type Product = {
  id: string; // único
  name: string;
  category: string;
  price: number; // precio final en pesos (0 si es "consultar")
  oldPrice?: number; // precio anterior REAL: si es mayor que price, sale en Ofertas
  consult?: boolean; // true: no se vende por carrito, se consulta por WhatsApp
  stock?: number; // si no lo ponés, no se limita ni se muestra
  brand?: string;
  description?: string;
  specs?: string[];
  image?: string;
  featured?: boolean;
};

// Los productos se editan desde el panel /admin (archivo content/products.json).
// Se descartan los campos vacíos para que el panel no deje valores nulos.
const clean = (o: Record<string, unknown>) =>
  Object.fromEntries(
    Object.entries(o).filter(([, v]) => v !== null && v !== "" && !(Array.isArray(v) && v.length === 0)),
  ) as unknown as Product;

export const products: Product[] = (data.products as Record<string, unknown>[]).map(clean);
