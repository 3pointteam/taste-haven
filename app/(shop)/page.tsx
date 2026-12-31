import Storefront from "@/components/Storefront";
import { DEFAULT_GALLERY_IMAGES } from "@/lib/gallery";
import { getPublicSiteSettings } from "@/lib/site-settings";
import { getHomeGalleryImages, getPublicProducts } from "@/lib/storefront-data";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [products, settings, galleryImages] = await Promise.all([
    getPublicProducts(),
    getPublicSiteSettings(),
    getHomeGalleryImages(),
  ]);
  const mpesaMode = process.env.MPESA_ENVIRONMENT?.trim().toLowerCase() === "production" ? "production" : "sandbox";
  return <Storefront products={products} galleryImages={galleryImages.length ? galleryImages : DEFAULT_GALLERY_IMAGES} mpesaMode={mpesaMode} settings={settings} />;
}
