import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS, formatPrice } from "@/lib/products";
import ProductPageClient from "./ProductPageClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return { title: "Товар не найден" };
  return {
    title:       product.name,
    description: `${product.brand} — ${product.name}. Купить за ${formatPrice(product.price)}.`,
  };
}

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();
  return <ProductPageClient product={product} />;
}