import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, WHATSAPP_NUMBER } from "../../data/content";
import { useActiveSection, useIsScrolled } from "../../hooks/useHeaderState";
import Logo from "./Logo";
import { WhatsAppIcon } from "../common/Icons";

const SECTION_IDS = NAV_LINKS.map((l) => l.href.slice(1));

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useIsScrolled();
  const active = useActiveSection(SECTION_IDS);

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Close the mobile menu when the viewport grows to desktop size
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const linkBase =
    "relative rounded-full px-3 py-2 text-[0.95rem] font-semibold transition-colors duration-200 hover:text-gold focus-visible:text-gold";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "border-b border-gold/25 bg-ivory/95 shadow-[0_8px_24px_-16px_rgb(56_36_23/0.35)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav aria-label="Main navigation" className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <Logo />

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href.slice(1);
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`${linkBase} ${isActive ? "text-gold after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-saffron" : "text-brown/85"}`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a href="#enquiry" className="btn-primary hidden !min-h-11 !px-5 !py-2.5 text-sm xl:inline-flex">
            Apply for Franchise
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brown/20 bg-ivory text-brown transition hover:border-gold hover:text-gold xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile / tablet menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-gold/20 bg-ivory px-5 pb-6 pt-3 shadow-lg xl:hidden"
      >
        <ul className="grid gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href.slice(1);
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "true" : undefined}
                  className={`flex min-h-12 items-center justify-between rounded-2xl px-4 text-base font-semibold transition ${
                    isActive ? "bg-cream text-gold" : "text-brown hover:bg-cream/60"
                  }`}
                >
                  {link.label}
                  {isActive && <span className="h-2 w-2 rounded-full bg-saffron" aria-hidden="true" />}
                </a>
              </li>
            );
          })}
        </ul>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <a href="#enquiry" onClick={() => setOpen(false)} className="btn-primary w-full">
            Apply for Franchise
          </a>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline w-full"
          >
            <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
            WhatsApp Us
          </a>
        </div>
      </div>
    </header>
  );
}
