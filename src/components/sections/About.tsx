import { Eye, Target, Fingerprint, Heart } from "lucide-react";
import { BRAND } from "../../data/content";
import Reveal from "../common/Reveal";
import SectionHeading from "../common/SectionHeading";

const IDENTITY = [
  { name: "Saffron Yellow", hex: "#E6A817", note: "Highlights & CTAs" },
  { name: "Golden Yellow", hex: "#C98B24", note: "Accents" },
  { name: "Warm Cream", hex: "#F8EBCB", note: "Backgrounds" },
  { name: "Soft Ivory", hex: "#FFF9EC", note: "Cards & surfaces" },
  { name: "Dark Brown", hex: "#382417", note: "Typography" },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-ivory py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          id="about-title"
          eyebrow="About Keshar Amruttulya"
          title="A warm cup of gud ki chai, served across India"
        />

        {/* Brand story */}
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="space-y-5 lg:col-span-7">
            <h3 className="font-display text-2xl font-bold text-brown sm:text-3xl">Our brand story</h3>
            <p className="lead">
              Keshar Amruttulya is a Gud Ki Chai franchise built on one idea: a simple cup of tea made with gud (jaggery) can
              bring people together. The brand's promise,{" "}
              <em className="font-display text-xl not-italic text-gold">“केशर का स्वाद खास… अपनेपन का एहसास!”</em>, captures
              the taste and the feeling of belonging that every cup carries.
            </p>
            <p className="lead">
              Today the brand has grown to <strong className="font-semibold text-brown">{BRAND.outlets} franchise outlets</strong> across{" "}
              <strong className="font-semibold text-brown">{BRAND.states} states</strong>, and we welcome partners who share
              our commitment to quality and to the people they serve.
            </p>
          </Reveal>

          {/* Vision & Mission */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <Reveal as="article" className="card card-hover p-7" delay={100}>
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-saffron text-brown">
                <Eye className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="font-display text-2xl font-bold">Our Vision</h3>
              <p className="mt-2 text-[0.97rem] leading-relaxed text-brown/75">
                To make Keshar a trusted name in every neighbourhood, where growth for our partners and the taste of gud ki chai go hand in hand.
              </p>
            </Reveal>
            <Reveal as="article" className="card card-hover p-7" delay={180}>
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-saffron text-brown">
                <Target className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="font-display text-2xl font-bold">Our Mission</h3>
              <p className="mt-2 text-[0.97rem] leading-relaxed text-brown/75">
                To serve naturally sweet, consistent tea and to support every franchise partner with a clear package, clear process and clear values.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Brand identity */}
        <Reveal className="mt-16 rounded-[2rem] border border-gold/25 bg-cream p-6 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-5">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brown text-saffron">
                <Fingerprint className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="font-display text-3xl font-bold">Brand identity</h3>
              <p className="text-brown/75">
                Heritage-inspired and warm: saffron and golden tones for energy, cream and ivory for calm, and dark brown for
                strong, readable typography.
              </p>
              <p className="deva inline-flex items-center gap-2 rounded-full bg-ivory px-4 py-2 text-sm font-semibold text-brown">
                <Heart className="h-4 w-4 text-gold" aria-hidden="true" /> {BRAND.hindiTagline}
              </p>
            </div>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-5 lg:col-span-7" aria-label="Brand colour palette">
              {IDENTITY.map((c) => (
                <li key={c.hex} className="flex flex-col overflow-hidden rounded-2xl border border-brown/10 bg-ivory shadow-card">
                  <span className="h-20 w-full" style={{ backgroundColor: c.hex }} aria-hidden="true" />
                  <span className="p-3">
                    <span className="block text-sm font-bold text-brown">{c.name}</span>
                    <span className="block text-xs text-brown/60">{c.hex}</span>
                    <span className="mt-1 block text-[0.7rem] text-brown/55">{c.note}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
