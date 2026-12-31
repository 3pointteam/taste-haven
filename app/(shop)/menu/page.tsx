import type { Metadata } from "next";
import Storefront from "@/components/Storefront";
import { getPublicSiteSettings } from "@/lib/site-settings";
import { getPublicProducts } from "@/lib/storefront-data";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Menu | Taste Haven Bites & Food",
  description: "Browse Taste Haven cakes, pastries, Kenyan favourites and catering options. Add your choices to the basket and check out with M-Pesa.",
};

export default async function MenuPage() {
  const [products, settings] = await Promise.all([getPublicProducts(), getPublicSiteSettings()]);
  const mpesaMode = process.env.MPESA_ENVIRONMENT?.trim().toLowerCase() === "production" ? "production" : "sandbox";
  return <Storefront products={products} mpesaMode={mpesaMode} settings={settings} variant="menu" />;
}