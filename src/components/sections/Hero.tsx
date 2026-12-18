import { ArrowRight, MapPin } from "lucide-react";
import { BRAND, WHATSAPP_NUMBER } from "../../data/content";
import ImageSlot from "../common/ImageSlot";
import { KesharMark, WhatsAppIcon } from "../common/Icons";
import Reveal from "../common/Reveal";

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden bg-cream pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36">
      {/* quiet decorative shapes (no heavy gradients) */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-16 h-[30rem] w-[30rem] rounded-full bg-ivory/60 blur-2xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-saffron/20 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10">
        {/* Copy */}
        <div className="flex flex-col items-start gap-6 lg:col-span-6">
          <Reveal>
            <span className="eyebrow">Gud Ki Chai Franchise</span>
          </Reveal>

          <Reveal delay={80}>
            <h1 id="hero-title" className="font-display text-[2.6rem] font-bold leading-[1.04] tracking-tight text-brown sm:text-6xl lg:text-[4.1rem]">
              Tea that inspires growth,{" "}
              <span className="relative inline-block text-gold">
                values that build trust.
                <svg aria-hidden="true" viewBox="0 0 300 12" className="absolute -bottom-2 left-0 h-3 w-full text-saffron" preserveAspectRatio="none">
                  <path d="M2 8 C 60 2, 120 12, 180 6 S 280 4, 298 8" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="lead max-w-xl">
              Keshar Amruttulya brings naturally sweet gud ki chai to customers across India. With{" "}
              <strong className="font-semibold text-brown">{BRAND.outlets} outlets</strong> in{" "}
              <strong className="font-semibold text-brown">{BRAND.states} states</strong>, our franchise is built on taste that feels like home.
            </p>
          </Reveal>

          <Reveal delay={220} className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <a href="#enquiry" className="btn-primary w-full sm:w-auto">
              Apply for Franchise
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I am interested in the Keshar Amruttulya franchise.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline w-full sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5 text-[#1f9d55]" />
              Chat on WhatsApp
            </a>
          </Reveal>

          {/* Trust strip */}
          <Reveal delay={280} className="mt-2 grid w-full max-w-xl grid-cols-3 divide-x divide-brown/15 rounded-2xl border border-gold/25 bg-ivory/80 p-4 shadow-card">
            <div className="px-2 text-center sm:px-4">
              <p className="font-display text-2xl font-bold text-brown sm:text-3xl">{BRAND.outlets}</p>
              <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-brown/65 sm:text-xs">Outlets</p>
            </div>
            <div className="px-2 text-center sm:px-4">
              <p className="font-display text-2xl font-bold text-brown sm:text-3xl">{BRAND.states}</p>
              <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-brown/65 sm:text-xs">States</p>
            </div>
            <div className="px-2 text-center sm:px-4">
              <p className="font-display text-xl font-bold text-brown sm:text-2xl">₹2,55,000</p>
              <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-brown/65 sm:text-xs">+ GST Investment</p>
            </div>
          </Reveal>
        </div>

        {/* Visual composition */}
        <Reveal className="relative mx-auto w-full max-w-[26rem] lg:col-span-6 lg:max-w-none" delay={120}>
          <div className="relative mx-auto aspect-[4/5] w-[88%] sm:w-[78%] lg:w-[86%]">
            <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] bg-brown/90" />
            <div className="absolute inset-0 overflow-hidden rounded-[2rem] border border-gold/30 bg-ivory shadow-lift">
              <ImageSlot
                file="01-hero-gud-ki-chai.png"
                alt="Keshar Gud Ki Chai served in a cream cup with steam rising, Keshar Amruttulya brand creative"
                width={800}
                height={1000}
                placeholderTitle="Gud Ki Chai"
                priority
                className="object-cover object-top"
                placeholder={
                  <div className="flex h-full w-full flex-col items-center justify-center gap-5 bg-brown text-cream">
                    <KesharMark className="h-28 w-28 text-saffron" />
                    <p className="font-display text-3xl font-bold">Gud Ki Chai</p>
                    <p className="deva text-sm text-cream/80">{BRAND.hindiTagline}</p>
                  </div>
                }
              />
            </div>
          </div>

          {/* floating info badges */}
          <div className="absolute -left-1 top-[14%] flex items-center gap-3 rounded-2xl border border-gold/25 bg-ivory px-4 py-3 shadow-lift sm:-left-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-saffron text-brown">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-xl font-bold">12+ States</span>
              <span className="text-xs text-brown/65">Across India</span>
            </span>
          </div>
          <div className="absolute -bottom-5 -right-1 rounded-2xl bg-saffron px-4 py-3 text-brown shadow-lift sm:bottom-[10%] sm:-right-3">
            <span className="block text-[0.65rem] font-extrabold uppercase tracking-[0.18em]">Franchise from</span>
            <span className="font-display text-xl font-bold">₹2,55,000 + GST</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
