"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/products";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQty, totalPrice, totalCount } = useCart();

  // Блокируем скролл когда корзина открыта
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Затемнение */}
          <motion.div
            key="cart-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{    opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
            style={{
              position:        "fixed",
              inset:           0,
              zIndex:          60,
              backgroundColor: "rgba(0,0,0,0.6)",
              backdropFilter:  "blur(4px)",
            }}
          />

          {/* Drawer */}
          <motion.div
            key="cart-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{    x: "100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position:        "fixed",
              top:             0,
              right:           0,
              bottom:          0,
              zIndex:          65,
              width:           "min(480px, 100vw)",
              backgroundColor: "var(--color-surface)",
              borderLeft:      "1px solid var(--color-border)",
              display:         "flex",
              flexDirection:   "column",
            }}
          >
            {/* ── Шапка ── */}
            <div
              style={{
                display:        "flex",
                alignItems:     "center",
                justifyContent: "space-between",
                padding:        "1.5rem 1.75rem",
                borderBottom:   "1px solid var(--color-border)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <ShoppingBag size={18} style={{ color: "var(--color-text)" }} />
                <span
                  style={{
                    color:         "var(--color-text)",
                    fontSize:      "0.65rem",
                    fontWeight:    700,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                  }}
                >
                  Корзина
                </span>
                {totalCount > 0 && (
                  <span
                    style={{
                      backgroundColor: "var(--color-accent)",
                      color:           "var(--color-bg)",
                      fontSize:        "0.55rem",
                      fontWeight:      700,
                      padding:         "0.2rem 0.5rem",
                      borderRadius:    "999px",
                    }}
                  >
                    {totalCount}
                  </span>
                )}
              </div>

              <button
                onClick={closeCart}
                style={{
                  display:        "flex",
                  alignItems:     "center",
                  justifyContent: "center",
                  width:          "36px",
                  height:         "36px",
                  color:          "var(--color-muted)",
                  background:     "none",
                  border:         "none",
                  cursor:         "pointer",
                  transition:     "color 0.2s ease",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.color = "var(--color-text)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.color = "var(--color-muted)")
                }
              >
                <X size={18} />
              </button>
            </div>

            {/* ── Содержимое ── */}
            {items.length === 0 ? (
              <EmptyCart onClose={closeCart} />
            ) : (
              <>
                {/* Список товаров */}
                <div style={{ flex: 1, overflowY: "auto", padding: "1rem 1.75rem" }}>
                  {items.map((item, i) => (
                    <motion.div
                      key={`${item.product.id}-${item.size}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0  }}
                      exit={{    opacity: 0, x: 20  }}
                      transition={{ delay: i * 0.05 }}
                      style={{
                        display:      "grid",
                        gridTemplateColumns: "72px 1fr",
                        gap:          "1rem",
                        paddingTop:   "1.25rem",
                        paddingBottom: "1.25rem",
                        borderBottom: "1px solid var(--color-border)",
                      }}
                    >
                      {/* Картинка */}
                      <div
                        style={{
                          aspectRatio:     "1/1",
                          backgroundColor: "var(--color-border)",
                          display:         "flex",
                          alignItems:      "center",
                          justifyContent:  "center",
                          overflow:        "hidden",
                        }}
                      >
                        <span
                          style={{
                            fontFamily:    "var(--font-display)",
                            fontSize:      "0.5rem",
                            color:         "var(--color-muted)",
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            textAlign:     "center",
                          }}
                        >
                          {item.product.brand}
                        </span>
                      </div>

                      {/* Инфо */}
                      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                        <div>
                          <p
                            style={{
                              color:        "var(--color-text)",
                              fontSize:     "0.8rem",
                              fontWeight:   500,
                              marginBottom: "0.25rem",
                              lineHeight:   1.3,
                            }}
                          >
                            {item.product.name}
                          </p>
                          <p
                            style={{
                              color:         "var(--color-muted)",
                              fontSize:      "0.65rem",
                              letterSpacing: "0.1em",
                            }}
                          >
                            Размер: {item.size}
                          </p>
                        </div>

                        <div
                          style={{
                            display:        "flex",
                            alignItems:     "center",
                            justifyContent: "space-between",
                            marginTop:      "0.75rem",
                          }}
                        >
                          {/* Количество */}
                          <div
                            style={{
                              display:     "flex",
                              alignItems:  "center",
                              gap:         "0",
                              border:      "1px solid var(--color-border)",
                            }}
                          >
                            <QtyButton
                              onClick={() => updateQty(item.product.id, item.size, item.qty - 1)}
                            >
                              <Minus size={11} />
                            </QtyButton>
                            <span
                              style={{
                                width:     "32px",
                                textAlign: "center",
                                fontSize:  "0.75rem",
                                color:     "var(--color-text)",
                              }}
                            >
                              {item.qty}
                            </span>
                            <QtyButton
                              onClick={() => updateQty(item.product.id, item.size, item.qty + 1)}
                            >
                              <Plus size={11} />
                            </QtyButton>
                          </div>

                          {/* Цена + удалить */}
                          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                            <span style={{ color: "var(--color-text)", fontSize: "0.85rem", fontWeight: 600 }}>
                              {formatPrice(item.product.price * item.qty)}
                            </span>
                            <button
                              onClick={() => removeItem(item.product.id, item.size)}
                              style={{
                                color:      "var(--color-muted)",
                                background: "none",
                                border:     "none",
                                cursor:     "pointer",
                                padding:    "4px",
                                display:    "flex",
                                transition: "color 0.2s ease",
                              }}
                              onMouseEnter={(e) =>
                                ((e.currentTarget as HTMLButtonElement).style.color = "#ef4444")
                              }
                              onMouseLeave={(e) =>
                                ((e.currentTarget as HTMLButtonElement).style.color = "var(--color-muted)")
                              }
                            >
                              <X size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* ── Итог и кнопка ── */}
                <div
                  style={{
                    padding:    "1.5rem 1.75rem",
                    borderTop:  "1px solid var(--color-border)",
                  }}
                >
                  <div
                    style={{
                      display:        "flex",
                      justifyContent: "space-between",
                      alignItems:     "center",
                      marginBottom:   "1.25rem",
                    }}
                  >
                    <span
                      style={{
                        color:         "var(--color-muted)",
                        fontSize:      "0.65rem",
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                      }}
                    >
                      Итого
                    </span>
                    <span
                      style={{
                        color:      "var(--color-text)",
                        fontSize:   "1.25rem",
                        fontWeight: 700,
                      }}
                    >
                      {formatPrice(totalPrice)}
                    </span>
                  </div>

                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    style={{
                      display:         "flex",
                      alignItems:      "center",
                      justifyContent:  "center",
                      gap:             "0.5rem",
                      width:           "100%",
                      padding:         "1rem",
                      backgroundColor: "var(--color-text)",
                      color:           "var(--color-bg)",
                      textDecoration:  "none",
                      fontSize:        "0.65rem",
                      fontWeight:      700,
                      letterSpacing:   "0.25em",
                      textTransform:   "uppercase",
                      transition:      "background-color 0.2s ease",
                    }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = "var(--color-accent)")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = "var(--color-text)")
                    }
                  >
                    Оформить заказ
                    <ArrowRight size={14} />
                  </Link>

                  <p
                    style={{
                      color:     "var(--color-muted)",
                      fontSize:  "0.6rem",
                      textAlign: "center",
                      marginTop: "0.75rem",
                    }}
                  >
                    Бесплатная доставка по Махачкале
                  </p>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── Пустая корзина ───────────────────────────────────────
function EmptyCart({ onClose }: { onClose: () => void }) {
  return (
    <div
      style={{
        flex:           1,
        display:        "flex",
        flexDirection:  "column",
        alignItems:     "center",
        justifyContent: "center",
        gap:            "1rem",
        padding:        "2rem",
        textAlign:      "center",
      }}
    >
      <ShoppingBag size={48} style={{ color: "var(--color-border)" }} />
      <p
        style={{
          fontFamily:    "var(--font-display)",
          fontSize:      "1.5rem",
          color:         "var(--color-text)",
          textTransform: "uppercase",
        }}
      >
        Корзина пуста
      </p>
      <p style={{ color: "var(--color-muted)", fontSize: "0.8rem", maxWidth: "24ch" }}>
        Добавьте товары из каталога
      </p>
      <button
        onClick={onClose}
        className="btn-ghost"
        style={{ marginTop: "1rem" }}
      >
        Перейти в каталог
      </button>
    </div>
  );
}

// ─── Кнопка количества ────────────────────────────────────
function QtyButton({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      style={{
        width:          "28px",
        height:         "28px",
        display:        "flex",
        alignItems:     "center",
        justifyContent: "center",
        background:     "none",
        border:         "none",
        color:          "var(--color-muted)",
        cursor:         "pointer",
        transition:     "color 0.2s ease",
      }}
      onMouseEnter={(e) =>
        ((e.currentTarget as HTMLButtonElement).style.color = "var(--color-text)")
      }
      onMouseLeave={(e) =>
        ((e.currentTarget as HTMLButtonElement).style.color = "var(--color-muted)")
      }
    >
      {children}
    </button>
  );
}