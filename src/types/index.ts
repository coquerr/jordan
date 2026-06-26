// ─── Навигация ───────────────────────────────────────────
export interface NavLink {
  label: string;
  href:  string;
}

// ─── Продукт (понадобится позже) ─────────────────────────
export interface Product {
  id:       string;
  name:     string;
  brand:    string;
  price:    number;
  oldPrice?: number;
  images:   string[];
  category: "sneakers" | "clothing" | "accessories";
  sizes:    string[];
  isNew?:   boolean;
  isSale?:  boolean;
  slug:     string;
}

// ─── Категория ───────────────────────────────────────────
export interface Category {
  id:    string;
  label: string;
  href:  string;
  image: string;
}