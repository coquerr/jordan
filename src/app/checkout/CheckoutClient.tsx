"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Check, ChevronDown } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/products";

// ─── Типы ─────────────────────────────────────────────────
interface FormData {
  name:     string;
  phone:    string;
  city:     string;
  address:  string;
  delivery: "courier" | "pickup";
  payment:  "cash" | "card";
  comment:  string;
}

interface FormErrors {
  name?:    string;
  phone?:   string;
  city?:    string;
  address?: string;
}

const INITIAL: FormData = {
  name:     "",
  phone:    "",
  city:     "Махачкала",
  address:  "",
  delivery: "courier",
  payment:  "cash",
  comment:  "",
};

// ─── Компонент ────────────────────────────────────────────
export default function CheckoutClient() {
  const router = useRouter();
  const { items, totalPrice, totalCount, clearCart } = useCart();

  const [form,     setForm]     = useState<FormData>(INITIAL);
  const [errors,   setErrors]   = useState<FormErrors>({});
  const [loading,  setLoading]  = useState(false);
  const [success,  setSuccess]  = useState(false);

  // Если корзина пуста — редирект
  if (totalCount === 0 && !success) {
    return (
      <div
        style={{
          minHeight:      "100vh",
          display:        "flex",
          alignItems:     "center",
          justifyContent: "center",
          flexDirection:  "column",
          gap:            "1rem",
          backgroundColor: "var(--color-bg)",
        }}
      >
        <p
          style={{
            fontFamily:    "var(--font-display)",
            fontSize:      "2rem",
            color:         "var(--color-text)",
            textTransform: "uppercase",
          }}
        >
          Корзина пуста
        </p>
        <button
          className="btn-ghost"
          onClick={() => router.push("/catalog")}
        >
          Перейти в каталог
        </button>
      </div>
    );
  }

  function validate(): boolean {
    const e: FormErrors = {};
    if (!form.name.trim())    e.name    = "Введите имя";
    if (!form.phone.trim())   e.phone   = "Введите телефон";
    if (!form.city.trim())    e.city    = "Введите город";
    if (form.delivery === "courier" && !form.address.trim())
      e.address = "Введите адрес доставки";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit() {
    if (!validate()) return;
    setLoading(true);
    // Имитация отправки
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSuccess(true);
    clearCart();
  }

  function handleChange(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  // ── Экран успеха ──
  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0  }}
        style={{
          minHeight:      "100vh",
          display:        "flex",
          alignItems:     "center",
          justifyContent: "center",
          flexDirection:  "column",
          gap:            "1.5rem",
          backgroundColor: "var(--color-bg)",
          textAlign:      "center",
          padding:        "2rem",
        }}
      >
        <div
          style={{
            width:           "64px",
            height:          "64px",
            borderRadius:    "50%",
            backgroundColor: "var(--color-accent)",
            display:         "flex",
            alignItems:      "center",
            justifyContent:  "center",
            marginBottom:    "0.5rem",
          }}
        >
          <Check size={28} style={{ color: "var(--color-bg)" }} />
        </div>

        <h1
          style={{
            fontFamily:    "var(--font-display)",
            fontSize:      "clamp(2rem, 5vw, 4rem)",
            color:         "var(--color-text)",
            textTransform: "uppercase",
            lineHeight:    1,
          }}
        >
          Заказ принят!
        </h1>

        <p style={{ color: "var(--color-muted)", fontSize: "0.9rem", maxWidth: "36ch", lineHeight: 1.7 }}>
          Мы свяжемся с вами в ближайшее время для подтверждения заказа.
        </p>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center", marginTop: "1rem" }}>
          <button className="btn-primary" onClick={() => router.push("/catalog")}>
            Продолжить покупки
          </button>
          <button className="btn-ghost" onClick={() => router.push("/")}>
            На главную
          </button>
        </div>
      </motion.div>
    );
  }

  const deliveryCost = form.delivery === "courier" ? 500 : 0;
  const grandTotal   = totalPrice + deliveryCost;

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "var(--color-bg)" }}>
      <div
        style={{
          width:        "100%",
          maxWidth:     "1600px",
          marginLeft:   "auto",
          marginRight:  "auto",
          paddingLeft:  "clamp(2.5rem, 5vw, 5rem)",
          paddingRight: "clamp(2.5rem, 5vw, 5rem)",
          paddingTop:   "clamp(2rem, 4vw, 3rem)",
          paddingBottom: "clamp(4rem, 8vw, 6rem)",
        }}
      >
        {/* Заголовок */}
        <p className="section-eyebrow" style={{ marginBottom: "0.5rem" }}>
          Jordans MHK
        </p>
        <h1
          style={{
            fontFamily:    "var(--font-display)",
            fontSize:      "clamp(2.5rem, 6vw, 5rem)",
            color:         "var(--color-text)",
            textTransform: "uppercase",
            lineHeight:    1,
            marginBottom:  "clamp(2rem, 4vw, 3.5rem)",
          }}
        >
          Оформление
        </h1>

        {/* Сетка: форма + summary */}
        <div
          style={{
            display:             "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(500px, 100%), 1fr))",
            gap:                 "clamp(2rem, 4vw, 4rem)",
            alignItems:          "start",
          }}
        >
          {/* ════ ФОРМА ════ */}
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>

            {/* Блок: Контакты */}
            <FormSection title="Контактные данные">
              <Field
                label="Имя и фамилия"
                value={form.name}
                onChange={(v) => handleChange("name", v)}
                placeholder="Магомед Алиев"
                error={errors.name}
                required
              />
              <Field
                label="Телефон"
                value={form.phone}
                onChange={(v) => handleChange("phone", v)}
                placeholder="+7 (928) 000-00-00"
                error={errors.phone}
                required
                type="tel"
              />
            </FormSection>

            {/* Блок: Доставка */}
            <FormSection title="Способ доставки">
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <RadioCard
                  active={form.delivery === "courier"}
                  onClick={() => handleChange("delivery", "courier")}
                  title="Курьер"
                  subtitle="500 ₽ · 1–2 дня"
                />
                <RadioCard
                  active={form.delivery === "pickup"}
                  onClick={() => handleChange("delivery", "pickup")}
                  title="Самовывоз"
                  subtitle="ул. Ляхова, 2"
                />
              </div>

              <AnimatePresence>
                {form.delivery === "courier" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{    opacity: 0, height: 0    }}
                    style={{ overflow: "hidden" }}
                  >
                    <div style={{ paddingTop: "1rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
                      <Field
                        label="Город"
                        value={form.city}
                        onChange={(v) => handleChange("city", v)}
                        placeholder="Махачкала"
                        error={errors.city}
                        required
                      />
                      <Field
                        label="Адрес"
                        value={form.address}
                        onChange={(v) => handleChange("address", v)}
                        placeholder="ул. Примерная, д. 1, кв. 10"
                        error={errors.address}
                        required
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </FormSection>

            {/* Блок: Оплата */}
            <FormSection title="Способ оплаты">
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <RadioCard
                  active={form.payment === "cash"}
                  onClick={() => handleChange("payment", "cash")}
                  title="Наличные"
                  subtitle="При получении"
                />
                <RadioCard
                  active={form.payment === "card"}
                  onClick={() => handleChange("payment", "card")}
                  title="Карта"
                  subtitle="При получении"
                />
              </div>
            </FormSection>

            {/* Блок: Комментарий */}
            <FormSection title="Комментарий к заказу">
              <textarea
                value={form.comment}
                onChange={(e) => handleChange("comment", e.target.value)}
                placeholder="Дополнительные пожелания..."
                rows={3}
                style={{
                  width:           "100%",
                  backgroundColor: "var(--color-surface)",
                  border:          "1px solid var(--color-border)",
                  color:           "var(--color-text)",
                  padding:         "0.875rem 1rem",
                  fontSize:        "0.85rem",
                  outline:         "none",
                  resize:          "vertical",
                  fontFamily:      "var(--font-sans)",
                  transition:      "border-color 0.2s ease",
                }}
                onFocus={(e) =>
                  (e.currentTarget.style.borderColor = "var(--color-muted)")
                }
                onBlur={(e) =>
                  (e.currentTarget.style.borderColor = "var(--color-border)")
                }
              />
            </FormSection>
          </div>

          {/* ════ SUMMARY ════ */}
          <div
            style={{
              position:        "sticky",
              top:             "calc(var(--header-h) + 1.5rem)",
              backgroundColor: "var(--color-surface)",
              border:          "1px solid var(--color-border)",
              padding:         "1.75rem",
            }}
          >
            <p
              style={{
                color:         "var(--color-text)",
                fontSize:      "0.6rem",
                fontWeight:    700,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                marginBottom:  "1.5rem",
              }}
            >
              Ваш заказ
            </p>

            {/* Товары */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "1.5rem" }}>
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}`}
                  style={{
                    display:        "flex",
                    justifyContent: "space-between",
                    alignItems:     "flex-start",
                    gap:            "1rem",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <p style={{ color: "var(--color-text)", fontSize: "0.8rem", lineHeight: 1.4 }}>
                      {item.product.name}
                    </p>
                    <p style={{ color: "var(--color-muted)", fontSize: "0.65rem", marginTop: "0.2rem" }}>
                      {item.product.brand} · р. {item.size} · {item.qty} шт.
                    </p>
                  </div>
                  <span style={{ color: "var(--color-text)", fontSize: "0.85rem", fontWeight: 600, whiteSpace: "nowrap" }}>
                    {formatPrice(item.product.price * item.qty)}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: "1rem", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              <SummaryRow label="Товары" value={formatPrice(totalPrice)} />
              <SummaryRow
                label="Доставка"
                value={deliveryCost === 0 ? "Бесплатно" : formatPrice(deliveryCost)}
              />
              <div
                style={{
                  display:        "flex",
                  justifyContent: "space-between",
                  paddingTop:     "0.75rem",
                  borderTop:      "1px solid var(--color-border)",
                  marginTop:      "0.25rem",
                }}
              >
                <span style={{ color: "var(--color-text)", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  Итого
                </span>
                <span style={{ color: "var(--color-text)", fontSize: "1.25rem", fontWeight: 700 }}>
                  {formatPrice(grandTotal)}
                </span>
              </div>
            </div>

            {/* Кнопка */}
            <button
              onClick={handleSubmit}
              disabled={loading}
              style={{
                width:           "100%",
                marginTop:       "1.5rem",
                padding:         "1rem",
                backgroundColor: loading ? "var(--color-border)" : "var(--color-text)",
                color:           loading ? "var(--color-muted)"  : "var(--color-bg)",
                border:          "none",
                fontSize:        "0.65rem",
                fontWeight:      700,
                letterSpacing:   "0.25em",
                textTransform:   "uppercase",
                cursor:          loading ? "not-allowed" : "pointer",
                transition:      "background-color 0.2s ease",
                display:         "flex",
                alignItems:      "center",
                justifyContent:  "center",
                gap:             "0.5rem",
              }}
              onMouseEnter={(e) => {
                if (!loading)
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--color-accent)";
              }}
              onMouseLeave={(e) => {
                if (!loading)
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--color-text)";
              }}
            >
              {loading ? "Отправляем..." : "Подтвердить заказ"}
            </button>

            <p style={{ color: "var(--color-muted)", fontSize: "0.6rem", textAlign: "center", marginTop: "0.75rem", lineHeight: 1.6 }}>
              Нажимая кнопку, вы соглашаетесь с условиями обработки данных
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Вспомогательные компоненты ───────────────────────────

function FormSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p
        style={{
          color:         "var(--color-text)",
          fontSize:      "0.6rem",
          fontWeight:    700,
          letterSpacing: "0.25em",
          textTransform: "uppercase",
          marginBottom:  "1.25rem",
          paddingBottom: "0.75rem",
          borderBottom:  "1px solid var(--color-border)",
        }}
      >
        {title}
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {children}
      </div>
    </div>
  );
}

function Field({
  label, value, onChange, placeholder, error, required, type = "text",
}: {
  label:       string;
  value:       string;
  onChange:    (v: string) => void;
  placeholder: string;
  error?:      string;
  required?:   boolean;
  type?:       string;
}) {
  return (
    <div>
      <label
        style={{
          display:       "block",
          color:         "var(--color-muted)",
          fontSize:      "0.6rem",
          fontWeight:    600,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          marginBottom:  "0.5rem",
        }}
      >
        {label}{required && <span style={{ color: "var(--color-accent)", marginLeft: "3px" }}>*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width:           "100%",
          backgroundColor: "var(--color-surface)",
          border:          `1px solid ${error ? "#ef4444" : "var(--color-border)"}`,
          color:           "var(--color-text)",
          padding:         "0.875rem 1rem",
          fontSize:        "0.85rem",
          outline:         "none",
          transition:      "border-color 0.2s ease",
          fontFamily:      "var(--font-sans)",
        }}
        onFocus={(e) => {
          if (!error) e.currentTarget.style.borderColor = "var(--color-muted)";
        }}
        onBlur={(e) => {
          if (!error) e.currentTarget.style.borderColor = "var(--color-border)";
        }}
      />
      {error && (
        <p style={{ color: "#ef4444", fontSize: "0.65rem", marginTop: "0.35rem" }}>
          {error}
        </p>
      )}
    </div>
  );
}

function RadioCard({
  active, onClick, title, subtitle,
}: {
  active:   boolean;
  onClick:  () => void;
  title:    string;
  subtitle: string;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        flex:            "1 1 140px",
        padding:         "1rem",
        border:          `1px solid ${active ? "var(--color-text)" : "var(--color-border)"}`,
        backgroundColor: active ? "rgba(245,245,245,0.05)" : "transparent",
        textAlign:       "left",
        cursor:          "pointer",
        transition:      "border-color 0.2s ease, background-color 0.2s ease",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.3rem" }}>
        <div
          style={{
            width:           "14px",
            height:          "14px",
            borderRadius:    "50%",
            border:          `2px solid ${active ? "var(--color-text)" : "var(--color-border)"}`,
            display:         "flex",
            alignItems:      "center",
            justifyContent:  "center",
            flexShrink:      0,
          }}
        >
          {active && (
            <div
              style={{
                width:           "6px",
                height:          "6px",
                borderRadius:    "50%",
                backgroundColor: "var(--color-text)",
              }}
            />
          )}
        </div>
        <span style={{ color: "var(--color-text)", fontSize: "0.8rem", fontWeight: 500 }}>
          {title}
        </span>
      </div>
      <p style={{ color: "var(--color-muted)", fontSize: "0.65rem", paddingLeft: "1.4rem" }}>
        {subtitle}
      </p>
    </button>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between" }}>
      <span style={{ color: "var(--color-muted)", fontSize: "0.75rem" }}>{label}</span>
      <span style={{ color: "var(--color-text)",  fontSize: "0.75rem" }}>{value}</span>
    </div>
  );
}