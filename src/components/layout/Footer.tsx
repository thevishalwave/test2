import { BRAND, CONTACTS, NAV_LINKS, WHATSAPP_NUMBER } from "../../data/content";
import { InstagramIcon, WhatsAppIcon } from "../common/Icons";
import Logo from "./Logo";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-brown text-cream">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 xl:grid-cols-4 lg:px-10">
        {/* Brand */}
        <div className="space-y-5">
          <Logo onDark />
          <p className="text-[0.95rem] leading-relaxed text-cream/75">
            Keshar Amruttulya is a Gud Ki Chai franchise with {BRAND.outlets} outlets across {BRAND.states} states. Naturally sweet tea, guided franchise
            support and a clear investment of {BRAND.investment}.
          </p>
          <p className="deva text-sm font-semibold text-saffron">{BRAND.hindiTagline}</p>
        </div>

        {/* Navigation */}
        <nav aria-label="Footer navigation">
          <h2 className="font-display text-xl font-bold text-ivory">Explore</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-[0.95rem]">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-flex min-h-9 items-center rounded hover:text-saffron">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#enquiry" className="inline-flex min-h-9 items-center rounded font-semibold text-saffron hover:text-cream">
                Apply for Franchise
              </a>
            </li>
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <h2 className="font-display text-xl font-bold text-ivory">Franchise Contact</h2>
          <ul className="mt-5 space-y-2 text-[0.95rem]">
            {CONTACTS.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className="inline-flex min-h-9 items-center rounded hover:text-saffron">
                  {p.display}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-light mt-5 !min-h-11 !px-5 !py-2 text-sm"
          >
            <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
          </a>
        </div>

        {/* Social */}
        <div>
          <h2 className="font-display text-xl font-bold text-ivory">Follow Us</h2>
          <ul className="mt-5 space-y-3">
            <li>
              <a
                href={CONTACTS.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 max-w-full items-center gap-3 rounded-2xl border border-cream/20 px-4 py-2.5 text-[0.95rem] transition hover:border-saffron hover:text-saffron"
              >
                <InstagramIcon className="h-5 w-5 shrink-0" />
                <span className="min-w-0 break-all text-left">
                  <span className="block font-semibold">Instagram</span>
                  <span className="block text-xs text-cream/65">{CONTACTS.instagram.handle}</span>
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/15">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 px-5 py-6 text-center text-sm text-cream/65 sm:flex-row sm:px-8 sm:text-left lg:px-10">
          <p>© {year} Keshar Amruttulya. All rights reserved.</p>
          <p>Tea that inspires growth, values that build trust.</p>
        </div>
      </div>
    </footer>
  );
}
