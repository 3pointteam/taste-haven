"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";
import ThemeSelector from "@/components/ThemeSelector";

const motionItems = ["Fresh from our kitchen", "Kenyan favourites", "Made with passion", "Bites made for sharing"];

export default function StoreHeader({ itemCount = 0, onOpenBasket }: { itemCount?: number; onOpenBasket?: () => void }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection(null);
      return;
    }

    const sectionIds = ["home", "menu", "about", "catering"];
    let animationFrame = 0;
    const updateActiveSection = () => {
      animationFrame = 0;
      const marker = window.innerHeight * 0.32;
      const activeId = sectionIds.find((id) => {
        const section = document.getElementById(id);
        if (!section) return false;
        const bounds = section.getBoundingClientRect();
        return bounds.top <= marker && bounds.bottom > marker;
      });
      setActiveSection(activeId ?? null);
    };
    const scheduleUpdate = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, [pathname]);

  const currentDestination = (route: string | null, section?: string) => {
    if (route && pathname === route) return "page";
    if (section && pathname === "/" && activeSection === section) return "location";
    return undefined;
  };

  return (
    <>
      <header className="store-header">
        <Link href="/" aria-label="Taste Haven home">
          <Image className="store-logo store-logo-dark" src="/logo.png" alt="" width={650} height={185} />
          <Image className="store-logo store-logo-light" src="/logo-light.png" alt="" width={1600} height={600} />
        </Link>
        <nav className={`store-nav${menuOpen ? " is-open" : ""}`} id="store-navigation" aria-label="Main navigation">
          <Link href="/#home" aria-current={currentDestination(null, "home")} onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="/#menu" aria-current={currentDestination("/menu", "menu")} onClick={() => setMenuOpen(false)}>Menu</Link>
          <Link href="/#about" aria-current={currentDestination("/about", "about")} onClick={() => setMenuOpen(false)}>About us</Link>
          <Link href="/contact" aria-current={currentDestination("/contact")} onClick={() => setMenuOpen(false)}>Reserve A Table</Link>
          <Link href="/#catering" aria-current={currentDestination(null, "catering")} onClick={() => setMenuOpen(false)}>Catering</Link>
          <Link className="mobile-admin-link" href="/admin/login" prefetch={false} onClick={() => setMenuOpen(false)}>Admin</Link>
        </nav>
        {menuOpen && <button className="mobile-nav-backdrop" onClick={() => setMenuOpen(false)} aria-label="Close navigation" />}
        <div className="header-actions">
          <ThemeSelector />
          <Link className="admin-header-link" href="/admin/login" prefetch={false}>Admin</Link>
          {onOpenBasket ? (
            <button className="bag-button" onClick={onOpenBasket} aria-label={`Open basket with ${itemCount} items`}>
              <ShoppingBag size={17} /><span>Basket</span><span className="bag-count">{itemCount}</span>
            </button>
          ) : (
            <Link className="bag-button" href="/#menu" aria-label="Browse the menu">
              <ShoppingBag size={17} /><span>Basket</span><span className="bag-count">{itemCount}</span>
            </Link>
          )}
          <button
            className="mobile-menu-toggle"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-controls="store-navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>
      <div className="header-motion-band">
        <div className="header-motion-track" aria-hidden="true">
          {[0, 1].map((repeat) => (
            <div className="header-motion-group" key={repeat}>
              {motionItems.map((item) => <span className="header-motion-item" key={`${repeat}-${item}`}><Sparkles size={13} />{item}</span>)}
            </div>
          ))}
        </div>
        <span className="sr-only">Fresh from our kitchen. Kenyan favourites. Made with passion. Bites made for sharing.</span>
      </div>
    </>
  );
}