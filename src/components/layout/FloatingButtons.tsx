import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { WHATSAPP_NUMBER } from "../../data/content";
import { WhatsAppIcon } from "../common/Icons";

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setShowTop(window.scrollY > 600);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      <button
        type="button"
        onClick={scrollTop}
        aria-label="Scroll to top of page"
        tabIndex={showTop ? 0 : -1}
        className={`fixed bottom-5 left-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-brown text-saffron shadow-lift transition-all duration-300 hover:bg-gold hover:text-brown sm:bottom-6 sm:left-6 ${
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp className="h-5 w-5" aria-hidden="true" />
      </button>

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I am interested in the Keshar Amruttulya franchise.")}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Keshar Amruttulya on WhatsApp"
        className="group fixed bottom-5 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift transition-transform duration-300 hover:-translate-y-1 sm:bottom-6 sm:right-6"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366]/40 motion-safe:animate-ping" aria-hidden="true" />
        <WhatsAppIcon className="relative h-7 w-7" />
      </a>
    </>
  );
}
