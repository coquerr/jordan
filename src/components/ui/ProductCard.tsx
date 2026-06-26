"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/products";

// Градиенты-placeholder пока нет реальных фото
const GRADIENTS = [
  "linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 50%, #1f1f1f 100%)",
  "linear-gradient(135deg, #141414 0%, #242424 50%, #1a1a1a 100%)",
  "linear-gradient(135deg, #1c1c1c 0%, #2c2820 50%, #1a1a14 100%)",
  "linear-gradient(135deg, #141414 0%, #201c1c 50%, #181414 100%)",
];

interface Props {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: Props) {
  const [hovered, setHovered] = useState(false);

  const gradient = GRADIENTS[index % GRADIENTS.length];

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ position: "relative" }}
    >
      <Link
        href={`/product/${product.slug}`}
        style={{ display: "block", textDecoration: "none", color: "inherit" }}
      >
        {/* ── Изображение ── */}
        <div
          style={{
            position: "relative",
            aspectRatio: "3/4",
            overflow: "hidden",
            background: gradient,
            marginBottom: "1rem",
          }}
        >
          {/* Placeholder текстура */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: 0.06,
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(3rem, 8vw, 6rem)",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                color: "white",
                textAlign: "center",
                lineHeight: 1.1,
                padding: "1rem",
              }}
            >
              {product.brand}
            </span>
          </div>

          {/* Hover overlay */}
          <motion.div
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "rgba(0,0,0,0.4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <motion.div
              animate={{
                y: hovered ? 0 : 12,
                opacity: hovered ? 1 : 0,
              }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                onClick={(e) => {
                  e.preventDefault();
                  window.location.href = `/product/${product.slug}`;
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  backgroundColor: "var(--color-text)",
                  color: "var(--color-bg)",
                  border: "none",
                  padding: "0.75rem 1.5rem",
                  fontSize: "0.625rem",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  transition: "background-color 0.2s ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor =
                    "var(--color-accent)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "var(--color-text)")
                }
              >
                <ShoppingBag size={13} />В корзину
              </button>
            </motion.div>
          </motion.div>

          {/* Бейджи */}
          <div
            style={{
              position: "absolute",
              top: "0.75rem",
              left: "0.75rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.35rem",
            }}
          >
            {product.isNew && (
              <span
                style={{
                  backgroundColor: "var(--color-text)",
                  color: "var(--color-bg)",
                  fontSize: "0.55rem",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  padding: "0.3rem 0.6rem",
                }}
              >
                New
              </span>
            )}
            {product.isSale && (
              <span
                style={{
                  backgroundColor: "var(--color-accent)",
                  color: "var(--color-bg)",
                  fontSize: "0.55rem",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  padding: "0.3rem 0.6rem",
                }}
              >
                Sale
              </span>
            )}
          </div>
        </div>

        {/* ── Информация о товаре ── */}
        <div>
          {/* Бренд */}
          <p
            style={{
              color: "var(--color-muted)",
              fontSize: "0.6rem",
              fontWeight: 600,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              marginBottom: "0.3rem",
            }}
          >
            {product.brand}
          </p>

          {/* Название */}
          <h3
            style={{
              color: "var(--color-text)",
              fontSize: "0.85rem",
              fontWeight: 500,
              lineHeight: 1.4,
              marginBottom: "0.6rem",
              transition: "color 0.2s ease",
              ...(hovered ? { color: "var(--color-accent)" } : {}),
            }}
          >
            {product.name}
          </h3>

          {/* Цена */}
          <div
            style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}
          >
            <span
              style={{
                color: "var(--color-text)",
                fontSize: "0.9rem",
                fontWeight: 600,
              }}
            >
              {formatPrice(product.price)}
            </span>
            {product.oldPrice && (
              <span
                style={{
                  color: "var(--color-muted)",
                  fontSize: "0.75rem",
                  textDecoration: "line-through",
                }}
              >
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
