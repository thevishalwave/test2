import { Award, BadgeIndianRupee, HandHeart, Leaf, Store, type LucideIcon } from "lucide-react";
import { BRAND } from "../../data/content";
import Reveal from "../common/Reveal";
import SectionHeading from "../common/SectionHeading";

const REASONS: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Leaf,
    title: "Naturally sweet, gud-based tea",
    text: "Every cup of Keshar Gud Ki Chai is sweetened naturally with gud (jaggery), the heart of the brand.",
  },
  {
    icon: Store,
    title: "Proven franchise network",
    text: `${BRAND.outlets} outlets and a presence in ${BRAND.states} states show the brand is already working in the market.`,
  },
  {
    icon: HandHeart,
    title: "Guided franchise support",
    text: "A clear seven-step process takes you from enquiry through setup, training and launch.",
  },
  {
    icon: BadgeIndianRupee,
    title: "Clear investment",
    text: `One defined investment of ${BRAND.investment}, with the complete package and materials listed upfront.`,
  },
  {
    icon: Award,
    title: "Brand recognition",
    text: "Keshar's identity, signage, mascot and menu materials are included so your outlet is recognised from day one.",
  },
];

export default function WhyChoose() {
  return (
    <section id="why-keshar" aria-labelledby="why-title" className="bg-ivory py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              id="why-title"
              align="left"
              eyebrow="Why Choose Keshar?"
              title="Brand strength, clear support, real value"
            />
          </div>
          <Reveal className="lg:col-span-5">
            <blockquote className="rounded-3xl border-l-4 border-saffron bg-cream/70 p-6">
              <p className="font-display text-2xl font-semibold leading-snug text-brown">“{BRAND.tagline}”</p>
              <footer className="mt-3 text-sm font-semibold text-gold">Keshar Amruttulya</footer>
            </blockquote>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {REASONS.map((r, i) => {
            const Icon = r.icon;
            // first 3 cards span 2 cols on desktop, last 2 span 3 — keeps a balanced grid
            const span = i < 3 ? "lg:col-span-2" : "lg:col-span-3";
            return (
              <Reveal as="li" key={r.title} delay={i * 80} className={`card card-hover p-7 sm:p-8 ${span}`}>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brown text-saffron">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold leading-tight text-brown">{r.title}</h3>
                <p className="mt-3 text-[0.97rem] leading-relaxed text-brown/72">{r.text}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
