import { Citrus, Coffee, CupSoda, GlassWater, Leaf, Milk, type LucideIcon } from "lucide-react";
import { PRODUCTS, type ProductIconName } from "../../data/content";
import Reveal from "../common/Reveal";
import SectionHeading from "../common/SectionHeading";

const ICONS: Record<ProductIconName, LucideIcon> = { Coffee, Leaf, Citrus, CupSoda, GlassWater, Milk };

const CATEGORY_STYLE: Record<string, string> = {
  Chai: "bg-cream text-brown",
  Coffee: "bg-brown text-cream",
  "Cold Drinks": "bg-saffron/25 text-brown",
};

export default function Products() {
  return (
    <section id="menu" aria-labelledby="menu-title" className="bg-cream py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          id="menu-title"
          eyebrow="Products & Menu"
          title="Nine favourites, priced for every cup"
          description="From the signature Gud Ki Chai to chilled favourites, the Keshar menu offers something for every craving."
        />

        <ul className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {PRODUCTS.map((p, i) => {
            const Icon = ICONS[p.icon];
            return (
              <Reveal as="li" key={p.name} delay={(i % 3) * 80} className="card card-hover group flex flex-col overflow-hidden">
                <article className="flex h-full flex-col">
                  <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-gradient-to-br from-ivory to-cream">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-saffron/15 to-transparent"
                    />
                    <span className="relative flex h-24 w-24 items-center justify-center rounded-full bg-ivory shadow-card ring-1 ring-gold/25 transition-transform duration-500 group-hover:scale-105">
                      <Icon className="h-11 w-11 text-gold" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider ${CATEGORY_STYLE[p.category]}`}>
                      {p.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-3 p-6">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-2xl font-bold leading-tight text-brown">{p.name}</h3>
                      <p className="shrink-0 rounded-xl bg-saffron px-3 py-1.5 font-display text-xl font-bold text-brown" aria-label={`Price ₹${p.price}`}>
                        ₹{p.price}
                      </p>
                    </div>
                    <p className="text-[0.95rem] leading-relaxed text-brown/70">{p.note}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>

        <Reveal className="mt-10 text-center">
          <p className="text-sm text-brown/60">Prices are as per the supplied Keshar menu. Prices in ₹.</p>
        </Reveal>
      </div>
    </section>
  );
}
