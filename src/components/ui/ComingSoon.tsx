"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ComingSoon({ title }: { title: string }) {
  return (
    <div
      style={{
        minHeight:      "100vh",
        backgroundColor: "var(--color-bg)",
        display:        "flex",
        flexDirection:  "column",
        alignItems:     "center",
        justifyContent: "center",
        gap:            "1.5rem",
        textAlign:      "center",
        padding:        "2rem",
      }}
    >
      <p className="section-eyebrow">Jordans MHK</p>

      <h1
        style={{
          fontFamily:    "var(--font-display)",
          fontSize:      "clamp(3rem, 10vw, 8rem)",
          color:         "var(--color-text)",
          textTransform: "uppercase",
          lineHeight:    0.95,
          letterSpacing: "-0.02em",
        }}
      >
        {title}
      </h1>

      <p
        style={{
          color:     "var(--color-muted)",
          fontSize:  "0.85rem",
          maxWidth:  "32ch",
          lineHeight: 1.7,
        }}
      >
        Этот раздел скоро будет готов.
        <br />
        Пока можете посмотреть наш каталог.
      </p>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center", marginTop: "0.5rem" }}>
        <Link href="/catalog" className="btn-primary">
          Перейти в каталог
        </Link>
        <Link
          href="/"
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
            transition:     "color 0.2s ease",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLAnchorElement).style.color = "var(--color-text)")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLAnchorElement).style.color = "var(--color-muted)")
          }
        >
          <ArrowLeft size={13} />
          На главную
        </Link>
      </div>
    </div>
  );
}