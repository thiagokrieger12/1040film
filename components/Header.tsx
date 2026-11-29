"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";

interface DropdownItem {
  label: string;
  href: string;
}

interface NavItem {
  label: string;
  href: string;
  dropdown?: DropdownItem[];
}

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Film Projects",
    href: "/#projects",
    dropdown: [
      { label: "Films Available", href: "/#" },
      { label: "Projects In Development", href: "/#" },
      { label: "Submit a New Film Project", href: "/#" },
      { label: "Project Consulting", href: "/#" },
      { label: "Dubbing & Translation", href: "/#" },
    ],
  },
  { label: "Partner Network", href: "/#" },
  {
    label: "About Us",
    href: "/#",
    dropdown: [
      { label: "Our Governance", href: "/#" },
      { label: "Our Team", href: "/#" },
      { label: "Our Mission & Vision", href: "/#" },
      { label: "What We Do", href: "/#" },
      { label: "How We Are Funded", href: "/#" },
      { label: "Work with Us", href: "/#" },
      { label: "What We Believe", href: "/#" },
      { label: "Contact Us", href: "/#" },
    ],
  },
  {
    label: "Research",
    href: "/#",
    dropdown: [
      { label: "Understand the Numbers", href: "/#" },
      { label: "Stats", href: "/#" },
      { label: "BAM / B4T", href: "/#" },
      { label: "Cultural Studies", href: "/#" },
      { label: "What is the 1040 Window?", href: "/#" },
      { label: "Why Film?", href: "/#" },
    ],
  },
];

function ChevronDown() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="11"
      height="11"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ marginTop: 1 }}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lang, setLang] = useState<"EN" | "PT">("EN");
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = useCallback(() => {
    const progress = Math.min(window.scrollY / 120, 1);
    setScrollProgress(progress);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const headerBg =
    scrollProgress > 0
      ? `rgba(31, 41, 55, ${scrollProgress * 0.96})`
      : "transparent";
  const headerBlur = scrollProgress > 0 ? `blur(${scrollProgress * 12}px)` : "none";

  return (
    <>
      <header
        className="site-header"
        style={{
          backgroundColor: headerBg,
          backdropFilter: headerBlur,
          WebkitBackdropFilter: headerBlur,
        }}
      >
        <div className="header-inner">
          {/* Logo */}
          <Link href="/" style={{ flexShrink: 0 }}>
            <Image
              src="/images/logo_white.png"
              alt="1040 Film Hub"
              width={140}
              height={40}
              style={{ height: 36, width: "auto" }}
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <nav
            className="desktop-nav"
            style={{ display: "flex", alignItems: "center", gap: 28 }}
          >
            {navItems.map((item) =>
              item.dropdown ? (
                <div key={item.label} className="nav-item-wrap" style={{ position: "relative" }}>
                  <button type="button">
                    {item.label}
                    <ChevronDown />
                  </button>
                  <div className="mega-menu">
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: `repeat(${Math.min(item.dropdown.length, 4)}, auto)`,
                        gap: "0 48px",
                        maxWidth: 900,
                      }}
                    >
                      {item.dropdown.map((sub) => (
                        <Link key={sub.label} href={sub.href}>
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link key={item.label} href={item.href}>
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Desktop Actions */}
          <div
            className="desktop-actions"
            style={{ display: "flex", alignItems: "center", gap: 16 }}
          >
            <div className="lang-toggle">
              <button
                type="button"
                className={lang === "EN" ? "active" : ""}
                onClick={() => setLang("EN")}
              >
                EN
              </button>
              <button
                type="button"
                className={lang === "PT" ? "active" : ""}
                onClick={() => setLang("PT")}
              >
                PT
              </button>
            </div>
            <Link href="/give" className="give-now-btn">
              Give Now
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="hamburger"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            type="button"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="mobile-menu" onClick={() => setMobileOpen(false)}>
          {navItems.map((item) => (
            <Link key={item.label} href={item.href}>
              {item.label}
            </Link>
          ))}
          <div style={{ marginTop: 24, display: "flex", alignItems: "center", gap: 16 }}>
            <div className="lang-toggle">
              <button
                type="button"
                className={lang === "EN" ? "active" : ""}
                onClick={(e) => {
                  e.stopPropagation();
                  setLang("EN");
                }}
              >
                EN
              </button>
              <button
                type="button"
                className={lang === "PT" ? "active" : ""}
                onClick={(e) => {
                  e.stopPropagation();
                  setLang("PT");
                }}
              >
                PT
              </button>
            </div>
            <Link href="/give" className="give-now-btn">
              Give Now
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
