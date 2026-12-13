import { prisma } from "@/lib/prisma";
import Storefront, { type StoreProduct } from "@/components/Storefront";
import { DEFAULT_GALLERY_IMAGES } from "@/lib/gallery";
import { getPublicSiteSettings } from "@/lib/site-settings";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [products, settings, galleryImages] = await Promise.all([
    prisma.product.findMany({
      where: { isAvailable: true },
      orderBy: { createdAt: "asc" },
      select: { id: true, name: true, description: true, price: true, imageUrl: true, category: true },
    }),
    getPublicSiteSettings(),
    prisma.galleryImage.findMany({
      where: { isVisible: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
      take: 6,
      select: { id: true, imageUrl: true, altText: true, caption: true },
    }),
  ]);
  const mpesaMode = process.env.MPESA_ENVIRONMENT?.trim().toLowerCase() === "production" ? "production" : "sandbox";
  return <Storefront products={products as StoreProduct[]} galleryImages={galleryImages.length ? galleryImages : DEFAULT_GALLERY_IMAGES} mpesaMode={mpesaMode} settings={settings} />;
}
