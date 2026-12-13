"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import ThemeSelector from "@/components/ThemeSelector";

export default function StoreHeader({ itemCount = 0, onOpenBasket }: { itemCount?: number; onOpenBasket?: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="store-header">
      <Link href="/" aria-label="Taste Haven home">
        <Image className="store-logo" src="/logo.png" alt="Taste Haven Bites & Food" width={650} height={185} priority />
      </Link>
      <nav className={`store-nav${menuOpen ? " is-open" : ""}`} id="store-navigation" aria-label="Main navigation">
        <Link href="/about" onClick={() => setMenuOpen(false)}>About</Link>
        <Link href="/menu" onClick={() => setMenuOpen(false)}>Menu</Link>
        <Link href="/gallery" onClick={() => setMenuOpen(false)}>Gallery</Link>
        <Link href="/#catering" onClick={() => setMenuOpen(false)}>Catering</Link>
        <Link href="/#story" onClick={() => setMenuOpen(false)}>Our Promise</Link>
        <Link href="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
      </nav>
      {menuOpen && <button className="mobile-nav-backdrop" onClick={() => setMenuOpen(false)} aria-label="Close navigation" />}
      <div className="header-actions">
        <ThemeSelector />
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
  );
}