"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const BRANDS = [
  "Air Jordan",
  "Nike",
  "Fear of God",
  "New Balance",
  "Adidas",
  "Stone Island",
  "Off-White",
  "Essentials",
  "Air Jordan",
  "Nike",
  "Fear of God",
  "New Balance",
  "Adidas",
  "Stone Island",
  "Off-White",
  "Essentials",
];

export default function Hero() {
  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        overflow: "hidden",
        backgroundColor: "var(--color-bg)",
      }}
    >
      {/* Фоновый градиент */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: `
            radial-gradient(ellipse 80% 60% at 70% 40%, rgba(200,169,110,0.07) 0%, transparent 60%),
            radial-gradient(ellipse 50% 80% at 20% 80%, rgba(255,255,255,0.03) 0%, transparent 50%)
          `,
        }}
      />

      {/* Декоративные линии */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
        }}
      >
        {[20, 40, 60, 80].map((pct) => (
          <div
            key={pct}
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: `${pct}%`,
              width: "1px",
              backgroundColor: "rgba(255,255,255,0.03)",
            }}
          />
        ))}
      </div>

      {/* Основной контент */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          paddingTop: "calc(var(--header-h) + 4rem)",
          paddingBottom: "clamp(3rem, 8vw, 6rem)",
          paddingLeft: "clamp(2.5rem, 5vw, 5rem)",
          paddingRight: "clamp(2.5rem, 5vw, 5rem)",
          width: "100%",
          maxWidth: "1600px",
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        <motion.div variants={stagger} initial="hidden" animate="show">
          {/* Eyebrow */}
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="section-eyebrow"
            style={{ marginBottom: "1.5rem" }}
          >
            Новая коллекция — 2026
          </motion.p>

          {/* Заголовок */}
          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(4.5rem, 14vw, 13rem)",
              lineHeight: 0.9,
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              color: "var(--color-text)",
              marginBottom: "clamp(1.5rem, 4vw, 3rem)",
              maxWidth: "14ch",
            }}
          >
            Носи <span style={{ color: "var(--color-accent)" }}>лучшее.</span>
            <br />
            Будь первым.
          </motion.h1>

          {/* Описание + кнопки */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "2rem",
            }}
          >
            <p
              style={{
                color: "var(--color-muted)",
                fontSize: "clamp(0.8rem, 1.2vw, 0.95rem)",
                lineHeight: 1.7,
                maxWidth: "38ch",
              }}
            >
              Оригинальные кроссовки и одежда премиум-класса.
              <br />
              Доставка по Махачкале и всему Дагестану.
            </p>

            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <Link href="/new" className="btn-primary">
                Смотреть коллекцию
                <ArrowRight size={14} />
              </Link>
              <Link href="/sneakers" className="btn-ghost">
                Кроссовки
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Бегущая строка */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          borderTop: "1px solid var(--color-border)",
          overflow: "hidden",
          padding: "1rem 0",
        }}
      >
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, ease: "linear", repeat: Infinity }}
          style={{
            display: "flex",
            gap: "3rem",
            width: "max-content",
            alignItems: "center",
          }}
        >
          {BRANDS.map((brand, i) => (
            <span
              key={i}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "0.85rem",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color:
                  i % 2 === 0 ? "var(--color-muted)" : "var(--color-border)",
                whiteSpace: "nowrap",
              }}
            >
              {brand}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Статистика */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "relative",
          zIndex: 2,
          borderTop: "1px solid var(--color-border)",
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
        }}
      >
        {[
          { value: "150+", label: "Моделей в наличии" },
          { value: "100%", label: "Оригинальная продукция" },
          { value: "3 года", label: "На рынке Дагестана" },
        ].map((item, i, arr) => (
          <div
            key={i}
            style={{
              padding: "1.5rem 2rem",
              borderRight:
                i < arr.length - 1 ? "1px solid var(--color-border)" : "none",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
                color: "var(--color-text)",
                lineHeight: 1,
                letterSpacing: "-0.01em",
              }}
            >
              {item.value}
            </p>
            <p
              style={{
                color: "var(--color-muted)",
                fontSize: "0.65rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginTop: "0.4rem",
              }}
            >
              {item.label}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
