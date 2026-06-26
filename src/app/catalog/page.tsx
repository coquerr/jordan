import type { Metadata } from "next";
import { Suspense } from "react";
import CatalogClient from "./CatalogClient";

export const metadata: Metadata = {
  title:       "Каталог",
  description: "Весь ассортимент Jordans MHK — кроссовки, одежда, аксессуары.",
};

export default function CatalogPage() {
  return (
    <Suspense fallback={
      <div style={{
        minHeight:       "100vh",
        backgroundColor: "var(--color-bg)",
        display:         "flex",
        alignItems:      "center",
        justifyContent:  "center",
      }}>
        <p style={{
          fontFamily:    "var(--font-display)",
          fontSize:      "2rem",
          color:         "var(--color-muted)",
          textTransform: "uppercase",
          letterSpacing: "0.2em",
        }}>
          Загрузка...
        </p>
      </div>
    }>
      <CatalogClient />
    </Suspense>
  );
}