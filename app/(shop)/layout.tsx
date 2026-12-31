import ChatWidget from "@/components/ChatWidget";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";
import StoreFooter from "@/components/StoreFooter";
import FixedPageActions from "@/components/FixedPageActions";
import { getPublicSiteSettings } from "@/lib/site-settings";

// Customer-facing pages only: question widget and support actions.
export const dynamic = "force-dynamic";

export default async function ShopLayout({ children }: { children: React.ReactNode }) {
  const settings = await getPublicSiteSettings();
  return <>{children}<StoreFooter whatsapp={settings.whatsapp} whatsappMessage={settings.whatsappMessage} email={settings.email} mapLocation={settings.mapLocation} instagram={settings.instagram} facebook={settings.facebook} tiktok={settings.tiktok} /><FloatingWhatsAppButton phone={settings.whatsapp} message={settings.whatsappMessage} /><FixedPageActions /><ChatWidget /></>;
}
