"use client";

import { useState, useEffect, useRef } from "react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingBag, Menu, X, ArrowRight } from "lucide-react";
import { NAV_LINKS, BRAND_NAME } from "@/lib/navigation";

// ─── Хук: определяем, проскроллил ли пользователь ────────
function useScrolled(threshold = 20) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}

// ─── Главный компонент ────────────────────────────────────
export default function Header() {
  const scrolled = useScrolled();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalCount, openCart } = useCart(); // позже подключим стор

  // Закрываем мобильное меню при изменении размера окна
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Блокируем скролл когда меню открыто
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      {/* ══════════════════════════════════════════
          ШАПКА
          ══════════════════════════════════════════ */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          height: "var(--header-h)",
          borderBottom: scrolled
            ? "1px solid var(--color-border)"
            : "1px solid transparent",
          backgroundColor: scrolled ? "rgba(10,10,10,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
          transition:
            "background-color 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease",
        }}
      >
        <div
          style={{
            height: "100%",
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            alignItems: "center",
            paddingLeft: "clamp(2.5rem, 5vw, 5rem)",
            paddingRight: "clamp(2.5rem, 5vw, 5rem)",
            maxWidth: "1600px",
            margin: "0 auto",
            width: "100%",
          }}
        >
          {/* ── ЛЕВАЯ КОЛОНКА: навигация (desktop) ── */}
          <nav style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
            {NAV_LINKS.slice(0, 2).map((link) => (
              <NavItem key={link.href} href={link.href} label={link.label} />
            ))}
          </nav>

          {/* ── ЦЕНТР: логотип ── */}
          <Link
            href="/"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.5rem",
              letterSpacing: "0.12em",
              color: "var(--color-text)",
              textDecoration: "none",
              whiteSpace: "nowrap",
              userSelect: "none",
            }}
          >
            {BRAND_NAME}
          </Link>

          {/* ── ПРАВАЯ КОЛОНКА: иконки + бургер ── */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              gap: "0.25rem",
            }}
          >
            {/* Правые ссылки (desktop) */}
            <nav
              style={{
                display: "flex",
                alignItems: "center",
                gap: "2rem",
                marginRight: "1.5rem",
              }}
              className="hidden lg:flex"
            >
              {NAV_LINKS.slice(2).map((link) => (
                <NavItem key={link.href} href={link.href} label={link.label} />
              ))}
            </nav>

            {/* Поиск */}
            <IconButton aria-label="Поиск">
              <Search size={17} />
            </IconButton>

            {/* Корзина */}
            <IconButton
              aria-label="Корзина"
              onClick={openCart}
              style={{ position: "relative" }}
            >
              <ShoppingBag size={17} />
              {totalCount > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: "6px",
                    right: "6px",
                    minWidth: "16px",
                    height: "16px",
                    borderRadius: "999px",
                    backgroundColor: "var(--color-accent)",
                    color: "var(--color-bg)",
                    fontSize: "0.5rem",
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "0 3px",
                  }}
                >
                  {totalCount}
                </span>
              )}
            </IconButton>

            {/* Бургер (mobile) */}
            <IconButton
              aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -45, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 45, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ display: "flex" }}
                  >
                    <X size={17} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 45, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -45, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ display: "flex" }}
                  >
                    <Menu size={17} />
                  </motion.span>
                )}
              </AnimatePresence>
            </IconButton>
          </div>
        </div>
      </motion.header>

      {/* ══════════════════════════════════════════
          МОБИЛЬНОЕ МЕНЮ
          ══════════════════════════════════════════ */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Затемнение фона */}
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMobileOpen(false)}
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 40,
                backgroundColor: "rgba(0,0,0,0.6)",
                backdropFilter: "blur(4px)",
              }}
            />

            {/* Само меню */}
            <motion.div
              key="mobile-menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: "fixed",
                top: 0,
                right: 0,
                bottom: 0,
                zIndex: 45,
                width: "min(340px, 90vw)",
                backgroundColor: "var(--color-surface)",
                borderLeft: "1px solid var(--color-border)",
                display: "flex",
                flexDirection: "column",
                padding: "calc(var(--header-h) + 2rem) 2rem 3rem",
                overflowY: "auto",
              }}
            >
              {/* Ссылки меню */}
              <nav style={{ flex: 1 }}>
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.1 + i * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        paddingTop: "1.25rem",
                        paddingBottom: "1.25rem",
                        borderBottom: "1px solid var(--color-border)",
                        color: "var(--color-text)",
                        textDecoration: "none",
                        fontFamily: "var(--font-display)",
                        fontSize: "2rem",
                        letterSpacing: "0.05em",
                        textTransform: "uppercase",
                        lineHeight: 1,
                      }}
                    >
                      {link.label}
                      <ArrowRight
                        size={18}
                        style={{ color: "var(--color-muted)" }}
                      />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Низ мобильного меню */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                style={{ paddingTop: "2rem" }}
              >
                <p
                  className="section-eyebrow"
                  style={{ marginBottom: "0.5rem" }}
                >
                  Махачкала
                </p>
                <p
                  style={{
                    color: "var(--color-muted)",
                    fontSize: "0.75rem",
                    lineHeight: 1.6,
                  }}
                >
                  ул. Ляхова, 2, 2 этаж
                  <br />
                  Пн–Вс: 11:00 – 22:00
                </p>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Вспомогательные компоненты ───────────────────────────

// Ссылка навигации с анимацией подчёркивания
function NavItem({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      style={{
        position: "relative",
        color: "var(--color-muted)",
        textDecoration: "none",
        fontSize: "0.625rem",
        fontWeight: 600,
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        padding: "4px 0",
        transition: "color 0.2s ease",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.color = "var(--color-text)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.color = "var(--color-muted)";
      }}
    >
      {label}
    </Link>
  );
}

// Кнопка-иконка
function IconButton({
  children,
  className = "",
  style = {},
  onClick,
  "aria-label": ariaLabel,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  "aria-label"?: string;
}) {
  return (
    <button
      aria-label={ariaLabel}
      onClick={onClick}
      className={className}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "40px",
        height: "40px",
        color: "var(--color-muted)",
        background: "none",
        border: "none",
        cursor: "pointer",
        borderRadius: "4px",
        transition: "color 0.2s ease, background-color 0.2s ease",
        ...style,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.color = "var(--color-text)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.color = "var(--color-muted)";
      }}
    >
      {children}
    </button>
  );
}
