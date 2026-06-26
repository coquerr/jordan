import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/ui/CartDrawer";
import { CartProvider } from "@/context/CartContext";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "JORDANS MHK — Premium Streetwear",
    template: "%s | JORDANS MHK",
  },
  description: "Оригинальные кроссовки и одежда в Махачкале. ул. Ляхова, 2. Jordans, Nike, Fear of God.",
  keywords: ["кроссовки", "одежда", "Махачкала", "streetwear", "Jordan", "Nike"],
  authors: [{ name: "Jordans MHK" }],
  creator: "Jordans MHK",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "JORDANS MHK",
    title: "JORDANS MHK — Premium Streetwear",
    description: "Премиальная одежда и обувь в Махачкале.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A0A0A",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={inter.variable} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0A0A0A] text-[#F5F5F5] antialiased">
        <CartProvider>
          <Header />
          <CartDrawer />
          <main style={{ paddingTop: "var(--header-h)" }}>
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}