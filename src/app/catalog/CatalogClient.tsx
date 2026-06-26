"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, LayoutGrid, LayoutList } from "lucide-react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ui/ProductCard";
import { PRODUCTS } from "@/lib/products";

type Category = "all" | "sneakers" | "clothing";
type SortKey  = "default" | "price-asc" | "price-desc" | "new" | "sale";
type ViewMode = "grid" | "list";

const CATEGORIES: { id: Category; label: string }[] = [
  { id: "all",      label: "Все"       },
  { id: "sneakers", label: "Кроссовки" },
  { id: "clothing", label: "Одежда"    },
];

const SORT_OPTIONS: { id: SortKey; label: string }[] = [
  { id: "default",    label: "По умолчанию"  },
  { id: "new",        label: "Сначала новые" },
  { id: "price-asc",  label: "Дешевле"       },
  { id: "price-desc", label: "Дороже"        },
];

const containerStyle = {
  width:        "100%",
  maxWidth:     "1600px",
  marginLeft:   "auto",
  marginRight:  "auto",
  paddingLeft:  "clamp(2.5rem, 5vw, 5rem)",
  paddingRight: "clamp(2.5rem, 5vw, 5rem)",
} as React.CSSProperties;

export default function CatalogClient() {
  const searchParams = useSearchParams();
  const [category, setCategory] = useState<Category>("all");
  const [sort,     setSort]     = useState<SortKey>("default");
  const [showSort, setShowSort] = useState(false);
  const [view,     setView]     = useState<ViewMode>("grid");

  useEffect(() => {
    const cat       = searchParams.get("category") as Category | null;
    const sortParam = searchParams.get("sort");
    if (cat && ["sneakers", "clothing"].includes(cat)) setCategory(cat);
    if (sortParam === "new")  setSort("new");
    if (sortParam === "sale") setSort("price-asc");
  }, [searchParams]);

  const products = useMemo(() => {
    let list = category === "all"
      ? [...PRODUCTS]
      : PRODUCTS.filter((p) => p.category === category);
    if (sort === "price-asc")  list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "new")  list = list.filter((p) => p.isNew).concat(list.filter((p) => !p.isNew));
    if (sort === "sale") list = list.filter((p) => p.isSale).concat(list.filter((p) => !p.isSale));
    return list;
  }, [category, sort]);

  const activeSort = SORT_OPTIONS.find((s) => s.id === sort)!;

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "var(--color-bg)" }}>

      {/* Шапка страницы */}
      <div style={{ borderBottom: "1px solid var(--color-border)", paddingTop: "clamp(2rem, 4vw, 3rem)", paddingBottom: "clamp(1.5rem, 3vw, 2rem)" }}>
        <div style={containerStyle}>
          <p className="section-eyebrow" style={{ marginBottom: "0.5rem" }}>Jordans MHK</p>
          <h1 style={{
            fontFamily:    "var(--font-display)",
            fontSize:      "clamp(2.5rem, 6vw, 5rem)",
            color:         "var(--color-text)",
            textTransform: "uppercase",
            lineHeight:    1,
            letterSpacing: "-0.01em",
          }}>
            Каталог
          </h1>
        </div>
      </div>

      {/* Фильтры */}
      <div style={{
        borderBottom:    "1px solid var(--color-border)",
        position:        "sticky",
        top:             "var(--header-h)",
        zIndex:          20,
        backgroundColor: "rgba(10,10,10,0.95)",
        backdropFilter:  "blur(12px)",
      }}>
        <div style={{
          ...containerStyle,
          display:        "flex",
          alignItems:     "center",
          justifyContent: "space-between",
          paddingTop:     "0.875rem",
          paddingBottom:  "0.875rem",
          gap:            "1rem",
          flexWrap:       "wrap",
        }}>

          {/* Категории */}
          <div style={{ display: "flex", gap: "0.375rem", flexWrap: "wrap" }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                style={{
                  padding:         "0.5rem 1rem",
                  fontSize:        "0.6rem",
                  fontWeight:      600,
                  letterSpacing:   "0.2em",
                  textTransform:   "uppercase",
                  border:          "1px solid",
                  borderColor:     category === cat.id ? "var(--color-text)"   : "var(--color-border)",
                  backgroundColor: category === cat.id ? "var(--color-text)"   : "transparent",
                  color:           category === cat.id ? "var(--color-bg)"     : "var(--color-muted)",
                  cursor:          "pointer",
                  transition:      "all 0.2s ease",
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Правая часть: вид + сортировка */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>

            {/* Переключатель вида */}
            <div style={{ display: "flex", border: "1px solid var(--color-border)" }}>
              <ViewButton
                active={view === "grid"}
                onClick={() => setView("grid")}
                title="Сетка"
              >
                <LayoutGrid size={13} />
              </ViewButton>
              <ViewButton
                active={view === "list"}
                onClick={() => setView("list")}
                title="Список"
              >
                <LayoutList size={13} />
              </ViewButton>
            </div>

            {/* Сортировка */}
            <div style={{ position: "relative" }}>
              <button
                onClick={() => setShowSort((v) => !v)}
                style={{
                  display:       "flex",
                  alignItems:    "center",
                  gap:           "0.5rem",
                  padding:       "0.5rem 1rem",
                  fontSize:      "0.6rem",
                  fontWeight:    600,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  border:        "1px solid var(--color-border)",
                  backgroundColor: "transparent",
                  color:         "var(--color-muted)",
                  cursor:        "pointer",
                }}
              >
                <SlidersHorizontal size={12} />
                {activeSort.label}
              </button>

              <AnimatePresence>
                {showSort && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0  }}
                    exit={{    opacity: 0, y: -8  }}
                    transition={{ duration: 0.2 }}
                    style={{
                      position:        "absolute",
                      top:             "calc(100% + 0.5rem)",
                      right:           0,
                      minWidth:        "180px",
                      backgroundColor: "var(--color-surface)",
                      border:          "1px solid var(--color-border)",
                      zIndex:          30,
                    }}
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => { setSort(opt.id); setShowSort(false); }}
                        style={{
                          display:         "block",
                          width:           "100%",
                          textAlign:       "left",
                          padding:         "0.75rem 1rem",
                          fontSize:        "0.7rem",
                          letterSpacing:   "0.1em",
                          border:          "none",
                          borderBottom:    "1px solid var(--color-border)",
                          backgroundColor: sort === opt.id ? "var(--color-border)" : "transparent",
                          color:           sort === opt.id ? "var(--color-text)"   : "var(--color-muted)",
                          cursor:          "pointer",
                        }}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Счётчик */}
      <div style={{ ...containerStyle, paddingTop: "1.5rem", paddingBottom: "0.5rem" }}>
        <p style={{ color: "var(--color-muted)", fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          {products.length} {getProductWord(products.length)}
        </p>
      </div>

      {/* Сетка товаров */}
      <div style={{ ...containerStyle, paddingTop: "1.5rem", paddingBottom: "clamp(4rem, 8vw, 7rem)" }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={`${category}-${sort}-${view}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{    opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={
              view === "grid"
                ? {
                    display:             "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(min(280px, 100%), 1fr))",
                    gap:                 "clamp(1rem, 2vw, 2rem)",
                  }
                : {
                    display:       "flex",
                    flexDirection: "column",
                    gap:           "0",
                  }
            }
          >
            {products.map((product, i) =>
              view === "grid" ? (
                <ProductCard key={product.id} product={product} index={i} />
              ) : (
                <ListCard key={product.id} product={product} index={i} />
              )
            )}
          </motion.div>
        </AnimatePresence>

        {products.length === 0 && (
          <div style={{ textAlign: "center", padding: "6rem 0", color: "var(--color-muted)" }}>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "2rem", marginBottom: "0.5rem" }}>
              Ничего не найдено
            </p>
            <p style={{ fontSize: "0.8rem" }}>Попробуйте другую категорию</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Карточка горизонтального вида ────────────────────────
import Link from "next/link";
import { formatPrice } from "@/lib/products";

function ListCard({ product, index }: { product: (typeof PRODUCTS)[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      style={{ borderBottom: "1px solid var(--color-border)" }}
    >
      <Link
        href={`/product/${product.slug}`}
        style={{
          display:        "flex",
          alignItems:     "center",
          gap:            "1.5rem",
          padding:        "1.25rem 0",
          textDecoration: "none",
          color:          "inherit",
          transition:     "background-color 0.2s ease",
        }}
        onMouseEnter={(e) =>
          ((e.currentTarget as HTMLAnchorElement).style.paddingLeft = "0.5rem")
        }
        onMouseLeave={(e) =>
          ((e.currentTarget as HTMLAnchorElement).style.paddingLeft = "0")
        }
      >
        {/* Картинка */}
        <div style={{
          width:           "80px",
          flexShrink:      0,
          aspectRatio:     "1/1",
          backgroundColor: "var(--color-surface)",
          border:          "1px solid var(--color-border)",
          display:         "flex",
          alignItems:      "center",
          justifyContent:  "center",
        }}>
          <span style={{
            fontFamily:    "var(--font-display)",
            fontSize:      "0.45rem",
            color:         "var(--color-muted)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}>
            {product.brand}
          </span>
        </div>

        {/* Инфо */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ color: "var(--color-muted)", fontSize: "0.55rem", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "0.25rem" }}>
            {product.brand}
          </p>
          <p style={{ color: "var(--color-text)", fontSize: "0.95rem", fontWeight: 500 }}>
            {product.name}
          </p>
        </div>

        {/* Бейджи */}
        <div style={{ display: "flex", gap: "0.35rem" }}>
          {product.isNew && (
            <span style={{ backgroundColor: "var(--color-text)", color: "var(--color-bg)", fontSize: "0.5rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", padding: "0.25rem 0.5rem" }}>
              New
            </span>
          )}
          {product.isSale && (
            <span style={{ backgroundColor: "var(--color-accent)", color: "var(--color-bg)", fontSize: "0.5rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", padding: "0.25rem 0.5rem" }}>
              Sale
            </span>
          )}
        </div>

        {/* Цена */}
        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <p style={{ color: "var(--color-text)", fontSize: "1rem", fontWeight: 600 }}>
            {formatPrice(product.price)}
          </p>
          {product.oldPrice && (
            <p style={{ color: "var(--color-muted)", fontSize: "0.75rem", textDecoration: "line-through" }}>
              {formatPrice(product.oldPrice)}
            </p>
          )}
        </div>
      </Link>
    </motion.div>
  );
}

// ─── Кнопка вида ──────────────────────────────────────────
function ViewButton({ active, onClick, title, children }: {
  active:   boolean;
  onClick:  () => void;
  title:    string;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      style={{
        width:           "34px",
        height:          "34px",
        display:         "flex",
        alignItems:      "center",
        justifyContent:  "center",
        backgroundColor: active ? "var(--color-text)"   : "transparent",
        color:           active ? "var(--color-bg)"     : "var(--color-muted)",
        border:          "none",
        cursor:          "pointer",
        transition:      "all 0.2s ease",
      }}
    >
      {children}
    </button>
  );
}

// ─── Склонение ────────────────────────────────────────────
function getProductWord(n: number): string {
  const mod10  = n % 10;
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 14) return "товаров";
  if (mod10 === 1)                   return "товар";
  if (mod10 >= 2 && mod10 <= 4)      return "товара";
  return "товаров";
}