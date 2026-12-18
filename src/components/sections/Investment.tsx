import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { BRAND, PACKAGE_GROUPS, WHATSAPP_NUMBER } from "../../data/content";
import Reveal from "../common/Reveal";
import SectionHeading from "../common/SectionHeading";
import { WhatsAppIcon } from "../common/Icons";

const INCLUDED = [
  "Service counter, gas range, wash basin and table",
  "Four serving trays and kitchen & crockery material",
  "4 × 8 LED acrylic board and scrolling LED display",
  "Menu card, tea benefits print and six-piece frame set",
  "Keshar brand statue",
];

export default function Investment() {
  return (
    <section id="investment" aria-labelledby="investment-title" className="bg-cream py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          id="investment-title"
          eyebrow="Franchise Investment"
          title="One clear investment, a complete package"
          description="Know your investment upfront. The package covers the outlet and kitchen materials listed in the sections below."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Price card */}
          <Reveal className="relative overflow-hidden rounded-[2rem] bg-brown p-8 text-ivory shadow-lift sm:p-10 lg:col-span-5">
            <div aria-hidden="true" className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-saffron/15" />
            <p className="eyebrow !text-saffron">Investment</p>
            <p className="mt-5 font-display text-5xl font-bold leading-none text-saffron sm:text-6xl">{BRAND.investment}</p>
            <p className="mt-4 text-cream/80">Franchise investment for the Gud Ki Chai franchise package, plus applicable GST.</p>

            <ul className="mt-8 space-y-3">
              {INCLUDED.map((item) => (
                <li key={item} className="flex gap-3 text-[0.97rem] text-cream/90">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-saffron" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#enquiry" className="btn-primary w-full sm:w-auto">
                Enquire About Investment <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I would like the investment details for the Keshar franchise.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light w-full sm:w-auto"
              >
                <WhatsAppIcon className="h-5 w-5" /> WhatsApp
              </a>
            </div>
          </Reveal>

          {/* Investment details */}
          <div className="space-y-6 lg:col-span-7">
            <Reveal as="article" className="card p-6 sm:p-8">
              <h3 className="font-display text-2xl font-bold">Investment details</h3>
              <dl className="mt-5 divide-y divide-brown/10">
                {[
                  ["Franchise investment", BRAND.investment],
                  ["Taxes", "GST applicable over and above the investment"],
                  ["Package", "Complete material set (see Package and Kitchen sections)"],
                  ["Agreement & payment", "Covered in Step 5 of the booking process"],
                  ["Training & launch", "Covered in Step 7 of the booking process"],
                ].map(([k, v]) => (
                  <div key={k} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                    <dt className="text-sm font-bold uppercase tracking-wide text-gold">{k}</dt>
                    <dd className="text-[0.97rem] text-brown/85">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal as="article" className="card p-6 sm:p-8" delay={100}>
              <h3 className="font-display text-2xl font-bold">What the investment covers</h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                {PACKAGE_GROUPS.map((g) => (
                  <li key={g.title} className="rounded-2xl bg-ivory p-4 ring-1 ring-gold/20">
                    <p className="text-sm font-bold text-brown">{g.title}</p>
                    <p className="mt-1 text-xs text-brown/65">{g.items.length} item{g.items.length > 1 ? "s" : ""}</p>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Disclaimer */}
            <Reveal className="flex gap-3 rounded-2xl border border-gold/35 bg-ivory p-5 text-sm leading-relaxed text-brown/80">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              <p>
                <strong className="text-brown">Disclaimer:</strong> The investment amount of {BRAND.investment} is shown for information. Final terms,
                inclusions and applicable GST are set out in the franchise agreement, and prices and package contents may change. This page does not
                promise any returns, profits or income. Please confirm details with our team before making any payment.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
