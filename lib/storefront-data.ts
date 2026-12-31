import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";

export const PUBLIC_PRODUCTS_TAG = "public-store-products";
export const PUBLIC_GALLERY_TAG = "public-gallery-images";

const loadPublicProducts = unstable_cache(
  () => prisma.product.findMany({
    where: { isAvailable: true },
    orderBy: { createdAt: "asc" },
    select: { id: true, name: true, description: true, price: true, imageUrl: true, category: true },
  }),
  ["public-store-products"],
  { revalidate: 300, tags: [PUBLIC_PRODUCTS_TAG] },
);

const loadHomeGalleryImages = unstable_cache(
  () => prisma.galleryImage.findMany({
    where: { isVisible: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    take: 6,
    select: { id: true, imageUrl: true, altText: true, caption: true },
  }),
  ["home-gallery-images"],
  { revalidate: 300, tags: [PUBLIC_GALLERY_TAG] },
);

const loadPublicGalleryImages = unstable_cache(
  () => prisma.galleryImage.findMany({
    where: { isVisible: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    select: { id: true, imageUrl: true, altText: true, caption: true },
  }),
  ["public-gallery-images"],
  { revalidate: 300, tags: [PUBLIC_GALLERY_TAG] },
);

export function getPublicProducts() {
  return loadPublicProducts();
}

export function getHomeGalleryImages() {
  return loadHomeGalleryImages();
}

export function getPublicGalleryImages() {
  return loadPublicGalleryImages();
}
