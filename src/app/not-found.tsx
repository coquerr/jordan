import Link from "next/link";

export default function NotFound() {
  return (
    <div
      style={{
        minHeight:       "100vh",
        backgroundColor: "var(--color-bg)",
        display:         "flex",
        flexDirection:   "column",
        alignItems:      "center",
        justifyContent:  "center",
        gap:             "1.5rem",
        textAlign:       "center",
        padding:         "2rem",
      }}
    >
      <p className="section-eyebrow">Ошибка</p>

      <h1
        style={{
          fontFamily:    "var(--font-display)",
          fontSize:      "clamp(5rem, 20vw, 15rem)",
          color:         "var(--color-text)",
          lineHeight:    0.9,
          letterSpacing: "-0.03em",
          opacity:       0.15,
        }}
      >
        404
      </h1>

      <p
        style={{
          color:      "var(--color-muted)",
          fontSize:   "0.9rem",
          marginTop:  "-1rem",
          lineHeight: 1.7,
        }}
      >
        Страница не найдена
      </p>

      <Link href="/" className="btn-primary">
        На главную
      </Link>
    </div>
  );
}