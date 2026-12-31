import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import { DEFAULT_SITE_SETTINGS } from "@/lib/default-site-settings";

export const PUBLIC_SITE_SETTINGS_TAG = "public-site-settings";

export type PublicSiteSettings = {
  whatsapp: string;
  email: string;
  address: string;
  instagram: string | null;
  facebook: string | null;
  tiktok: string | null;
  heroEyebrow: string;
  heroTitle: string;
  heroDescription: string;
  heroImageUrl: string;
  aboutHeading: string;
  aboutDescription: string;
  aboutHighlights: string;
  aboutImageUrl: string;
  cateringHeading: string;
  cateringDescription: string;
  cateringImageUrl: string;
  whatsappMessage: string;
  mapLocation: string;
};

const loadPublicSiteSettings = unstable_cache(async (): Promise<PublicSiteSettings> => {
  const settings = await prisma.siteSetting.findUnique({ where: { id: "singleton" } });
  return settings ? { ...DEFAULT_SITE_SETTINGS, ...settings } : DEFAULT_SITE_SETTINGS;
}, ["public-site-settings"], { revalidate: 300, tags: [PUBLIC_SITE_SETTINGS_TAG] });

export function getPublicSiteSettings(): Promise<PublicSiteSettings> {
  return loadPublicSiteSettings();
}