"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { Camera, Send } from "lucide-react";

const LINKS_CATALOG = [
  { label: "Кроссовки",  href: "/catalog?category=sneakers" },
  { label: "Одежда",     href: "/catalog?category=clothing" },
  { label: "Новинки",    href: "/catalog?sort=new"          },
  { label: "Sale",       href: "/catalog?sort=sale"         },
  { label: "Все товары", href: "/catalog"                   },
];

const LINKS_INFO = [
  { label: "О магазине", href: "/about" },
  { label: "Доставка", href: "/delivery" },
  { label: "Возврат", href: "/returns" },
  { label: "Оплата", href: "/payment" },
  { label: "Контакты", href: "/contacts" },
];

const colTitleStyle: React.CSSProperties = {
  color: "var(--color-text)",
  fontSize: "0.6rem",
  fontWeight: 700,
  letterSpacing: "0.25em",
  textTransform: "uppercase",
  marginBottom: "1.25rem",
};

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      style={{
        color: "var(--color-muted)",
        textDecoration: "none",
        fontSize: "0.8rem",
        transition: "color 0.2s ease",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.color =
          "var(--color-text)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.color =
          "var(--color-muted)";
      }}
    >
      {label}
    </Link>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "38px",
        height: "38px",
        border: "1px solid var(--color-border)",
        color: "var(--color-muted)",
        textDecoration: "none",
        transition: "border-color 0.2s ease, color 0.2s ease",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.borderColor =
          "var(--color-accent)";
        (e.currentTarget as HTMLAnchorElement).style.color =
          "var(--color-accent)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.borderColor =
          "var(--color-border)";
        (e.currentTarget as HTMLAnchorElement).style.color =
          "var(--color-muted)";
      }}
    >
      {children}
    </a>
  );
}

function ContactItem({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div>
      <p
        style={{
          color: "var(--color-muted)",
          fontSize: "0.55rem",
          fontWeight: 600,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          marginBottom: "0.2rem",
        }}
      >
        {label}
      </p>
      {href ? (
        <a
          href={href}
          style={{
            color: "var(--color-text)",
            textDecoration: "none",
            fontSize: "0.8rem",
            transition: "color 0.2s ease",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.color =
              "var(--color-accent)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.color =
              "var(--color-text)";
          }}
        >
          {value}
        </a>
      ) : (
        <p style={{ color: "var(--color-text)", fontSize: "0.8rem" }}>
          {value}
        </p>
      )}
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: "var(--color-surface)",
        borderTop: "1px solid var(--color-border)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: "0.875rem",
          paddingBottom: "0.875rem",
          paddingLeft: "clamp(2.5rem, 5vw, 5rem)",
          paddingRight: "clamp(2.5rem, 5vw, 5rem)",
          gap: "1rem",
          flexWrap: "wrap",
          maxWidth: "1600px",
          margin: "0 auto",
          width: "100%",
        }}
      >
        <div>
          <Link
            href="/"
            style={{
              display: "inline-block",
              fontFamily: "var(--font-display)",
              fontSize: "1.75rem",
              letterSpacing: "0.1em",
              color: "var(--color-text)",
              textDecoration: "none",
              marginBottom: "1rem",
            }}
          >
            JORDANS MHK
          </Link>

          <p
            style={{
              color: "var(--color-muted)",
              fontSize: "0.8rem",
              lineHeight: 1.7,
              maxWidth: "24ch",
              marginBottom: "1.75rem",
            }}
          >
            Оригинальная одежда и обувь премиум-класса в Махачкале.
          </p>

          <div style={{ display: "flex", gap: "0.5rem" }}>
            <SocialLink href="https://instagram.com" label="Instagram">
              <Camera size={16} />
            </SocialLink>
            <SocialLink href="https://t.me" label="Telegram">
              <Send size={16} />
            </SocialLink>
          </div>
        </div>

        <div>
          <p style={colTitleStyle}>Каталог</p>
          <nav
            style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
          >
            {LINKS_CATALOG.map((link) => (
              <FooterLink key={link.href} href={link.href} label={link.label} />
            ))}
          </nav>
        </div>

        <div>
          <p style={colTitleStyle}>Информация</p>
          <nav
            style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
          >
            {LINKS_INFO.map((link) => (
              <FooterLink key={link.href} href={link.href} label={link.label} />
            ))}
          </nav>
        </div>

        <div>
          <p style={colTitleStyle}>Контакты</p>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            <ContactItem label="Адрес" value="Махачкала, ул. Ляхова, 2, 2 этаж" />
            <ContactItem
              label="Телефон"
              value="+7 (933) 888-00-11"
              href="tel:+79338880011"
            />
            <ContactItem
              label="WhatsApp"
              value="Написать нам"
              href="https://wa.me/79338880011"
            />
            <ContactItem label="Режим работы" value="Пн–Вс: 11:00 – 22:00" />
          </div>
        </div>
      </div>

      <div style={{ borderTop: "1px solid var(--color-border)" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "0.875rem",
            paddingBottom: "0.875rem",
            paddingLeft: "clamp(2.5rem, 5vw, 5rem)",
            paddingRight: "clamp(2.5rem, 5vw, 5rem)",
            gap: "1rem",
            flexWrap: "wrap",
            maxWidth: "1600px",
            margin: "0 auto",
            width: "100%",
          }}
        >
          <p style={{ color: "var(--color-muted)", fontSize: "0.65rem" }}>
            © {year} Jordans MHK. Все права защищены.
          </p>
          <p
            style={{
              color: "var(--color-border)",
              fontSize: "0.6rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Махачкала · Дагестан · Россия
          </p>
        </div>
      </div>
    </footer>
  );
}
