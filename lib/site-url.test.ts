import { describe, expect, it } from "vitest";
import { resolveAuthUrl, resolveSiteUrl } from "./site-url";

describe("resolveSiteUrl", () => {
  it("uses the public site URL when it is a valid absolute HTTP URL", () => {
    expect(resolveSiteUrl("https://tastehaven.example/path")).toBeInstanceOf(URL);
    expect(resolveSiteUrl("https://tastehaven.example/path").href).toBe("https://tastehaven.example/");
  });

  it("falls back to the auth URL when the public site URL is invalid", () => {
    expect(resolveSiteUrl("NEXT_PUBLIC_SITE_URL", "https://auth.example/path").href).toBe("https://auth.example/");
  });

  it("uses the production domain when both configured URLs are invalid", () => {
    expect(resolveSiteUrl("NEXT_PUBLIC_SITE_URL", "localhost:3000").href).toBe("https://www.tastehavenbites.co.ke/");
  });

  it("rejects non-HTTP protocols and credential-bearing URLs", () => {
    expect(resolveSiteUrl("javascript:alert(1)", undefined).href).toBe("https://www.tastehavenbites.co.ke/");
    expect(resolveSiteUrl("https://user:pass@example.com", undefined).href).toBe("https://www.tastehavenbites.co.ke/");
  });

  it("uses the auth URL as the preferred authentication origin", () => {
    expect(resolveAuthUrl("https://auth.example", "https://public.example").origin).toBe("https://auth.example");
    expect(resolveAuthUrl("NEXT_PUBLIC_SITE_URL", "https://public.example").origin).toBe("https://public.example");
  });
});
