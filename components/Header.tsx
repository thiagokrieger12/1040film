"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Button from "./Button";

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

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function HamburgerIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function DesktopDropdown({ item }: { item: NavItem }) {
  return (
    <div className="relative group">
      <button className="flex items-center gap-1 text-sm text-white/90 hover:text-white transition-colors py-2">
        {item.label}
        <ChevronDown className="mt-0.5 transition-transform group-hover:rotate-180" />
      </button>
      <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
        <div className="bg-white rounded-lg shadow-xl py-2 min-w-[220px]">
          {item.dropdown!.map((sub) => (
            <Link
              key={sub.label}
              href={sub.href}
              className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-accent transition-colors"
            >
              {sub.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileDropdown({
  item,
  isOpen,
  toggle,
}: {
  item: NavItem;
  isOpen: boolean;
  toggle: () => void;
}) {
  return (
    <div>
      <button
        onClick={toggle}
        className="flex items-center justify-between w-full text-white/90 py-3 border-b border-white/10"
      >
        <span>{item.label}</span>
        <ChevronDown
          className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      {isOpen && (
        <div className="pl-4 pb-2">
          {item.dropdown!.map((sub) => (
            <Link
              key={sub.label}
              href={sub.href}
              className="block py-2 text-sm text-white/70 hover:text-white transition-colors"
            >
              {sub.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [lang, setLang] = useState<"EN" | "PT">("EN");

  const toggleMobileDropdown = (label: string) => {
    setOpenDropdown(openDropdown === label ? null : label);
  };

  return (
    <header className="sticky top-0 z-50 bg-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/images/logo_white.png"
              alt="1040 Film Hub"
              width={140}
              height={40}
              className="h-9 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) =>
              item.dropdown ? (
                <DesktopDropdown key={item.label} item={item} />
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm text-white/90 hover:text-white transition-colors py-2"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Right side: Lang toggle + Give Now */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => setLang(lang === "EN" ? "PT" : "EN")}
              className="text-sm text-white/70 hover:text-white transition-colors"
            >
              <span className={lang === "EN" ? "text-white font-semibold" : ""}>
                EN
              </span>
              <span className="mx-1">|</span>
              <span className={lang === "PT" ? "text-white font-semibold" : ""}>
                PT
              </span>
            </button>
            <Button href="/give" variant="solid" className="text-sm px-5 py-2">
              Give Now
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <CloseIcon /> : <HamburgerIcon />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-navy border-t border-white/10">
          <div className="px-6 py-4 space-y-1">
            {navItems.map((item) =>
              item.dropdown ? (
                <MobileDropdown
                  key={item.label}
                  item={item}
                  isOpen={openDropdown === item.label}
                  toggle={() => toggleMobileDropdown(item.label)}
                />
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="block text-white/90 py-3 border-b border-white/10"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              )
            )}
            <div className="pt-4 flex items-center justify-between">
              <button
                onClick={() => setLang(lang === "EN" ? "PT" : "EN")}
                className="text-sm text-white/70"
              >
                <span className={lang === "EN" ? "text-white font-semibold" : ""}>
                  EN
                </span>
                <span className="mx-1">|</span>
                <span className={lang === "PT" ? "text-white font-semibold" : ""}>
                  PT
                </span>
              </button>
              <Button href="/give" variant="solid" className="text-sm px-5 py-2">
                Give Now
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
