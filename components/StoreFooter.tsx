import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import SocialLinks from "@/components/SocialLinks";

type StoreFooterProps = {
  whatsapp: string;
  email: string;
  mapLocation: string;
  whatsappMessage: string;
  instagram: string | null;
  facebook: string | null;
  tiktok: string | null;
};

const digitsOnly = (value: string) => value.replace(/\D/g, "");
const prettyPhone = (value: string) => {
  const digits = digitsOnly(value);
  if (digits.length === 12 && digits.startsWith("254")) return `+${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6, 9)} ${digits.slice(9)}`;
  return value;
};

export default function StoreFooter({ whatsapp, email, mapLocation, instagram, facebook, tiktok }: StoreFooterProps) {
  return (
    <footer className="persistent-footer" id="contact">
      <a href={`tel:+${digitsOnly(whatsapp)}`}><Phone size={15} /><span>{prettyPhone(whatsapp)}</span></a>
      <a href={`mailto:${email}`}><Mail size={15} /><span>{email}</span></a>
      <span className="footer-location"><MapPin size={15} /><span>{mapLocation}</span></span>
      <nav aria-label="Footer navigation"><Link href="/terms">Terms & Conditions</Link><Link href="/privacy">Privacy Policy</Link></nav>
      <SocialLinks instagram={instagram} facebook={facebook} tiktok={tiktok} className="footer-socials" />
    </footer>
  );
}