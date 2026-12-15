import { Facebook, Instagram, Music2 } from "lucide-react";

function socialHref(value: string | null): string | null {
  if (!value?.trim()) return null;
  const trimmed = value.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const url = new URL(trimmed);
      url.protocol = "https:";
      return url.toString();
    } catch {
      return null;
    }
  }
  try {
    const url = new URL(`https://${trimmed}`);
    return url.toString();
  } catch {
    return null;
  }
}

export default function SocialLinks({ instagram, facebook, tiktok, className = "" }: {
  instagram: string | null;
  facebook: string | null;
  tiktok: string | null;
  className?: string;
}) {
  const links = [
    { label: "Instagram", value: socialHref(instagram) ?? "https://www.instagram.com/", icon: Instagram },
    { label: "Facebook", value: socialHref(facebook) ?? "https://www.facebook.com/", icon: Facebook },
    { label: "TikTok", value: socialHref(tiktok) ?? "https://www.tiktok.com/", icon: Music2 },
  ];

  return (
    <nav className={`social-links ${className}`.trim()} aria-label="Taste Haven social media">
      {links.map(({ label, value, icon: Icon }) => (
        <a key={label} href={value ?? undefined} target="_blank" rel="noreferrer" aria-label={label} title={label}>
          <Icon size={18} aria-hidden="true" />
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
