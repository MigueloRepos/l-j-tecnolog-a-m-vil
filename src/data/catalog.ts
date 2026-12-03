/**
 * Demo catalogue. Illustrative samples only — no real prices or stock.
 * Shape mirrors what a future admin/API would return (id, slug, category id, etc.).
 */
export type CategoryId =
  | "smartphones"
  | "audio"
  | "cargadores"
  | "smartwatches"
  | "fundas"
  | "otros";

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
  icon: "smartphone" | "headphones" | "cable" | "watch" | "shield" | "sparkles";
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  categoryId: CategoryId;
  highlights: string[];
  /** Kept null until real pricing comes from the admin. */
  price: number | null;
  featured: boolean;
}

export const categories: Category[] = [
  { id: "smartphones", name: "Smartphones", description: "Gamas alta, media y de entrada de las marcas líderes.", icon: "smartphone" },
  { id: "audio", name: "Audio", description: "Audífonos inalámbricos, de diadema y bocinas portátiles.", icon: "headphones" },
  { id: "cargadores", name: "Cargadores y cables", description: "Carga rápida, inalámbrica y cables resistentes.", icon: "cable" },
  { id: "smartwatches", name: "Smartwatches", description: "Relojes y pulseras inteligentes para tu día a día.", icon: "watch" },
  { id: "fundas", name: "Fundas y protección", description: "Fundas, micas y protectores para cada modelo.", icon: "shield" },
  { id: "otros", name: "Otros accesorios", description: "Soportes, power banks, adaptadores y más.", icon: "sparkles" },
];

export const products: Product[] = [
  { id: "p1", slug: "iphone", name: "iPhone (modelos recientes)", brand: "Apple", categoryId: "smartphones", highlights: ["iOS", "Varias capacidades"], price: null, featured: true },
  { id: "p2", slug: "samsung-galaxy", name: "Samsung Galaxy", brand: "Samsung", categoryId: "smartphones", highlights: ["Serie S, A y Z", "Android"], price: null, featured: true },
  { id: "p3", slug: "xiaomi-redmi", name: "Xiaomi / Redmi", brand: "Xiaomi", categoryId: "smartphones", highlights: ["Redmi y Redmi Note", "Gran relación calidad-precio"], price: null, featured: true },
  { id: "p4", slug: "google-pixel", name: "Google Pixel", brand: "Google", categoryId: "smartphones", highlights: ["Android puro", "Fotografía computacional"], price: null, featured: true },
  { id: "p5", slug: "oppo", name: "OPPO", brand: "OPPO", categoryId: "smartphones", highlights: ["Series Reno y A", "Carga rápida"], price: null, featured: true },
  { id: "a1", slug: "audifonos-inalambricos", name: "Audífonos inalámbricos", brand: "Varias marcas", categoryId: "audio", highlights: ["Bluetooth", "Estuche de carga"], price: null, featured: false },
  { id: "a2", slug: "bocina-portatil", name: "Bocina portátil", brand: "Varias marcas", categoryId: "audio", highlights: ["Bluetooth", "Formato compacto"], price: null, featured: false },
  { id: "a3", slug: "cargador-rapido-usb-c", name: "Cargador rápido USB-C", brand: "Varias marcas", categoryId: "cargadores", highlights: ["Carga rápida", "Compatible con varios equipos"], price: null, featured: false },
  { id: "a4", slug: "cable-trenzado", name: "Cable trenzado USB-C / Lightning", brand: "Varias marcas", categoryId: "cargadores", highlights: ["Diferentes largos", "Uso intensivo"], price: null, featured: false },
  { id: "a5", slug: "smartwatch", name: "Smartwatch", brand: "Varias marcas", categoryId: "smartwatches", highlights: ["Notificaciones", "Actividad física"], price: null, featured: false },
  { id: "a6", slug: "funda-protectora", name: "Funda protectora", brand: "Varias marcas", categoryId: "fundas", highlights: ["Por modelo", "Varios estilos"], price: null, featured: false },
  { id: "a7", slug: "mica-cristal", name: "Mica de cristal templado", brand: "Varias marcas", categoryId: "fundas", highlights: ["Por modelo", "Protección de pantalla"], price: null, featured: false },
  { id: "a8", slug: "power-bank", name: "Power bank", brand: "Varias marcas", categoryId: "otros", highlights: ["Varias capacidades", "Portátil"], price: null, featured: false },
];

export const brands = ["Apple", "Samsung", "Xiaomi", "Redmi", "Google Pixel", "OPPO"];

export function categoryName(id: CategoryId): string {
  return categories.find((c) => c.id === id)?.name ?? "";
}

/** Case- and accent-insensitive filter used by the catalogue search. */
export function filterProducts(list: Product[], categoryId: CategoryId | "all", query: string): Product[] {
  const norm = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
  const q = norm(query.trim());
  return list.filter((p) => {
    if (categoryId !== "all" && p.categoryId !== categoryId) return false;
    if (!q) return true;
    return norm([p.name, p.brand, categoryName(p.categoryId), ...p.highlights].join(" ")).includes(q);
  });
}
