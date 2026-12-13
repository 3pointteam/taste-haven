import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/lib/whatsapp";

export default function FloatingWhatsAppButton({ phone, message }: { phone: string; message: string }) {
  const href = whatsappHref(phone, message);
  if (!href) return null;

  return (
    <a
      className="floating-whatsapp"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Taste Haven on WhatsApp"
      title="WhatsApp"
    >
      <MessageCircle size={23} aria-hidden="true" />
    </a>
  );
}