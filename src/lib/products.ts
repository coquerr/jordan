import type { Product } from "@/types";

export const PRODUCTS: Product[] = [
  {
    id:       "1",
    slug:     "air-jordan-1-retro-high-og",
    name:     "Air Jordan 1 Retro High OG",
    brand:    "Jordan",
    price:    24900,
    images:   ["/images/placeholder-1.jpg", "/images/placeholder-2.jpg"],
    category: "sneakers",
    sizes:    ["40", "41", "42", "43", "44", "45"],
    isNew:    true,
  },
  {
    id:       "2",
    slug:     "nike-tech-fleece-hoodie",
    name:     "Nike Tech Fleece Hoodie",
    brand:    "Nike",
    price:    12900,
    oldPrice: 15900,
    images:   ["/images/placeholder-3.jpg", "/images/placeholder-4.jpg"],
    category: "clothing",
    sizes:    ["S", "M", "L", "XL"],
    isSale:   true,
  },
  {
    id:       "3",
    slug:     "air-jordan-4-retro",
    name:     "Air Jordan 4 Retro",
    brand:    "Jordan",
    price:    28900,
    images:   ["/images/placeholder-1.jpg", "/images/placeholder-2.jpg"],
    category: "sneakers",
    sizes:    ["40", "41", "42", "43", "44"],
    isNew:    true,
  },
  {
    id:       "4",
    slug:     "essentials-oversized-tee",
    name:     "Essentials Oversized Tee",
    brand:    "Fear of God",
    price:    8900,
    images:   ["/images/placeholder-3.jpg", "/images/placeholder-4.jpg"],
    category: "clothing",
    sizes:    ["XS", "S", "M", "L", "XL"],
  },
  {
    id:       "5",
    slug:     "nike-dunk-low-retro",
    name:     "Nike Dunk Low Retro",
    brand:    "Nike",
    price:    16900,
    oldPrice: 19900,
    images:   ["/images/placeholder-1.jpg", "/images/placeholder-2.jpg"],
    category: "sneakers",
    sizes:    ["39", "40", "41", "42", "43", "44", "45"],
    isSale:   true,
  },
  {
    id:       "6",
    slug:     "nb-550-white-grey",
    name:     "550 White Grey",
    brand:    "New Balance",
    price:    14900,
    images:   ["/images/placeholder-3.jpg", "/images/placeholder-4.jpg"],
    category: "sneakers",
    sizes:    ["40", "41", "42", "43", "44"],
    isNew:    true,
  },
];

// Утилита форматирования цены
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("ru-RU", {
    style:    "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(price);
}