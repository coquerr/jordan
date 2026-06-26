import type { NavLink } from "@/types";

export const NAV_LINKS: NavLink[] = [
  { label: "Кроссовки", href: "/catalog?category=sneakers" },
  { label: "Одежда",    href: "/catalog?category=clothing" },
  { label: "Новинки",   href: "/catalog?sort=new"          },
  { label: "Sale",      href: "/catalog?sort=sale"         },
];

export const BRAND_NAME = "JORDANS MHK";

export const CONTACTS = {
  address:   "ул. Ляхова, 2, 2 этаж",
  city:      "Махачкала, 367008",
  phone:     "+7 (933) 888-00-11",
  phoneTel:  "tel:+79338880011",
  whatsapp:  "https://wa.me/79338880011",
  telegram:  "https://t.me/+79338880011",
  hours:     "Пн–Вс: 11:00 – 22:00",
  instagram: "https://instagram.com/jordans.mkh",
};