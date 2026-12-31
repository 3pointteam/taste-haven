const DEFAULT_SITE_URL = "https://www.tastehavenbites.co.ke";

function parseSiteUrl(value: string | undefined): URL | null {
  if (!value) return null;

  try {
    const url = new URL(value.trim());
    if ((url.protocol !== "http:" && url.protocol !== "https:") || url.username || url.password) return null;
    return new URL(url.origin);
  } catch {
    return null;
  }
}

export function resolveSiteUrl(publicSiteUrl?: string, authUrl?: string): URL {
  return parseSiteUrl(publicSiteUrl) ?? parseSiteUrl(authUrl) ?? new URL(DEFAULT_SITE_URL);
}

export function resolveAuthUrl(authUrl?: string, publicSiteUrl?: string): URL {
  return resolveSiteUrl(authUrl, publicSiteUrl);
}

export function getSiteUrl(): URL {
  return resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL, process.env.NEXTAUTH_URL);
}

export function getAuthUrl(): URL {
  return resolveAuthUrl(process.env.NEXTAUTH_URL, process.env.NEXT_PUBLIC_SITE_URL);
}
