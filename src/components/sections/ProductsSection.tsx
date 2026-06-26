"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import ProductCard from "@/components/ui/ProductCard";
import { PRODUCTS } from "@/lib/products";

const FILTERS = [
  { id: "all",      label: "Все"       },
  { id: "sneakers", label: "Кроссовки" },
  { id: "clothing", label: "Одежда"    },
] as const;

type FilterId = typeof FILTERS[number]["id"];

export default function ProductsSection() {
  const [active, setActive] = useState<FilterId>("all");

  const filtered = useMemo(() =>
    active === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === active),
    [active]
  );

  return (
    <section
      style={{
        backgroundColor: "var(--color-bg)",
        paddingTop:      "clamp(4rem, 8vw, 7rem)",
        paddingBottom:   "clamp(4rem, 8vw, 7rem)",
      }}
    >
      <div
        style={{
          width:        "100%",
          maxWidth:     "1600px",
          marginLeft:   "auto",
          marginRight:  "auto",
          paddingLeft:  "clamp(2.5rem, 5vw, 5rem)",
          paddingRight: "clamp(2.5rem, 5vw, 5rem)",
        }}
      >
        {/* Шапка секции */}
        <div
          style={{
            display:        "flex",
            alignItems:     "flex-end",
            justifyContent: "space-between",
            flexWrap:       "wrap",
            gap:            "2rem",
            marginBottom:   "3rem",
          }}
        >
          <div>
            <p className="section-eyebrow" style={{ marginBottom: "0.75rem" }}>
              Каталог
            </p>
            <h2 className="section-title">
              Актуальные<br />модели
            </h2>
          </div>

          <Link
            href="/catalog"
            style={{
              display:        "flex",
              alignItems:     "center",
              gap:            "0.5rem",
              color:          "var(--color-muted)",
              textDecoration: "none",
              fontSize:       "0.65rem",
              fontWeight:     600,
              letterSpacing:  "0.2em",
              textTransform:  "uppercase",
              transition:     "color 0.2s ease",
              paddingBottom:  "0.25rem",
              borderBottom:   "1px solid var(--color-border)",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color = "var(--color-text)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color = "var(--color-muted)")
            }
          >
            Весь каталог
            <ArrowRight size={13} />
          </Link>
        </div>

        {/* Фильтры */}
        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "2.5rem", flexWrap: "wrap" }}>
          {FILTERS.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActive(filter.id)}
              style={{
                padding:         "0.6rem 1.25rem",
                fontSize:        "0.625rem",
                fontWeight:      600,
                letterSpacing:   "0.2em",
                textTransform:   "uppercase",
                border:          "1px solid",
                borderColor:     active === filter.id ? "var(--color-text)"   : "var(--color-border)",
                backgroundColor: active === filter.id ? "var(--color-text)"   : "transparent",
                color:           active === filter.id ? "var(--color-bg)"     : "var(--color-muted)",
                cursor:          "pointer",
                transition:      "all 0.25s ease",
              }}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Сетка товаров */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{    opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              display:             "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(260px, 100%), 1fr))",
              gap:                 "clamp(1rem, 2vw, 2rem)",
            }}
          >
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}