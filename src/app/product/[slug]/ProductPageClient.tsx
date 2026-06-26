"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag, ArrowLeft, Check } from "lucide-react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/products";

const GRADIENTS = [
  "linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 50%, #1f1f1f 100%)",
  "linear-gradient(135deg, #1c1c1c 0%, #2c2820 50%, #1a1a14 100%)",
];

export default function ProductPageClient({ product }: { product: Product }) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [added,        setAdded]        = useState(false);
  const { addItem } = useCart();

  function handleAddToCart() {
  if (!selectedSize) return;
  addItem(product, selectedSize);
  setAdded(true);
  setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "var(--color-bg)" }}>
      <div
        className="container-px"
        style={{
          paddingTop:    "clamp(2rem, 4vw, 3rem)",
          paddingBottom: "clamp(4rem, 8vw, 6rem)",
        }}
      >
        {/* Назад */}
        <Link
          href="/catalog"
          style={{
            display:        "inline-flex",
            alignItems:     "center",
            gap:            "0.5rem",
            color:          "var(--color-muted)",
            textDecoration: "none",
            fontSize:       "0.65rem",
            fontWeight:     600,
            letterSpacing:  "0.2em",
            textTransform:  "uppercase",
            marginBottom:   "2.5rem",
            transition:     "color 0.2s ease",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.color = "var(--color-text)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = "var(--color-muted)")
          }
        >
          <ArrowLeft size={13} />
          Назад в каталог
        </Link>

        {/* Основная сетка */}
        <div
          style={{
            display:             "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(400px, 100%), 1fr))",
            gap:                 "clamp(2rem, 5vw, 5rem)",
            alignItems:         "start",
          }}
        >
          {/* ── Изображение ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0   }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{
              aspectRatio:  "1/1",
              background:   GRADIENTS[0],
              position:     "relative",
              overflow:     "hidden",
              display:      "flex",
              alignItems:   "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                fontFamily:    "var(--font-display)",
                fontSize:      "clamp(3rem, 8vw, 6rem)",
                color:         "white",
                opacity:       0.06,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                textAlign:     "center",
                padding:       "1rem",
              }}
            >
              {product.brand}
            </span>

            {/* Бейджи */}
            <div style={{ position: "absolute", top: "1rem", left: "1rem", display: "flex", gap: "0.35rem" }}>
              {product.isNew && (
                <span style={{
                  backgroundColor: "var(--color-text)",
                  color:           "var(--color-bg)",
                  fontSize:        "0.55rem",
                  fontWeight:      700,
                  letterSpacing:   "0.2em",
                  textTransform:   "uppercase",
                  padding:         "0.3rem 0.6rem",
                }}>
                  New
                </span>
              )}
              {product.isSale && (
                <span style={{
                  backgroundColor: "var(--color-accent)",
                  color:           "var(--color-bg)",
                  fontSize:        "0.55rem",
                  fontWeight:      700,
                  letterSpacing:   "0.2em",
                  textTransform:   "uppercase",
                  padding:         "0.3rem 0.6rem",
                }}>
                  Sale
                </span>
              )}
            </div>
          </motion.div>

          {/* ── Информация ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0  }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Бренд */}
            <p className="section-eyebrow" style={{ marginBottom: "0.75rem" }}>
              {product.brand}
            </p>

            {/* Название */}
            <h1
              style={{
                fontFamily:    "var(--font-display)",
                fontSize:      "clamp(2rem, 4vw, 3.5rem)",
                color:         "var(--color-text)",
                textTransform: "uppercase",
                lineHeight:    1.05,
                letterSpacing: "-0.01em",
                marginBottom:  "1.5rem",
              }}
            >
              {product.name}
            </h1>

            {/* Цена */}
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
              <span style={{ fontSize: "1.75rem", fontWeight: 700, color: "var(--color-text)" }}>
                {formatPrice(product.price)}
              </span>
              {product.oldPrice && (
                <span style={{ fontSize: "1.1rem", color: "var(--color-muted)", textDecoration: "line-through" }}>
                  {formatPrice(product.oldPrice)}
                </span>
              )}
            </div>

            <div className="divider" style={{ marginBottom: "2rem" }} />

            {/* Размеры */}
            <div style={{ marginBottom: "2rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.75rem" }}>
                <p style={{ color: "var(--color-text)", fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase" }}>
                  Размер
                </p>
                {!selectedSize && (
                  <p style={{ color: "var(--color-accent)", fontSize: "0.6rem", letterSpacing: "0.1em" }}>
                    Выберите размер
                  </p>
                )}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    style={{
                      width:           "52px",
                      height:          "52px",
                      display:         "flex",
                      alignItems:      "center",
                      justifyContent:  "center",
                      border:          "1px solid",
                      borderColor:     selectedSize === size ? "var(--color-text)"   : "var(--color-border)",
                      backgroundColor: selectedSize === size ? "var(--color-text)"   : "transparent",
                      color:           selectedSize === size ? "var(--color-bg)"     : "var(--color-muted)",
                      fontSize:        "0.75rem",
                      fontWeight:      600,
                      cursor:          "pointer",
                      transition:      "all 0.2s ease",
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Кнопка */}
            <motion.button
              onClick={handleAddToCart}
              whileTap={{ scale: 0.97 }}
              disabled={!selectedSize}
              style={{
                width:           "100%",
                display:         "flex",
                alignItems:      "center",
                justifyContent:  "center",
                gap:             "0.75rem",
                padding:         "1.1rem",
                fontSize:        "0.65rem",
                fontWeight:      700,
                letterSpacing:   "0.25em",
                textTransform:   "uppercase",
                border:          "none",
                backgroundColor: added
                  ? "var(--color-accent)"
                  : selectedSize
                    ? "var(--color-text)"
                    : "var(--color-border)",
                color:           added || selectedSize
                  ? "var(--color-bg)"
                  : "var(--color-muted)",
                cursor:          selectedSize ? "pointer" : "not-allowed",
                transition:      "background-color 0.3s ease, color 0.3s ease",
                marginBottom:    "1rem",
              }}
            >
              {added ? (
                <><Check size={15} /> Добавлено</>
              ) : (
                <><ShoppingBag size={15} /> В корзину</>
              )}
            </motion.button>

            <div className="divider" style={{ marginBottom: "1.5rem" }} />

            {/* Детали */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {[
                ["Артикул",   product.id],
                ["Категория", product.category === "sneakers" ? "Кроссовки" : "Одежда"],
                ["Бренд",     product.brand],
              ].map(([key, val]) => (
                <div key={key} style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--color-muted)", fontSize: "0.7rem", letterSpacing: "0.1em" }}>
                    {key}
                  </span>
                  <span style={{ color: "var(--color-text)", fontSize: "0.7rem" }}>
                    {val}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}