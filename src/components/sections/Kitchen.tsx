import { KITCHEN_ITEMS } from "../../data/content";
import ImageSlot from "../common/ImageSlot";
import ItemIcon from "../common/ItemIcon";
import Reveal from "../common/Reveal";
import SectionHeading from "../common/SectionHeading";

export default function Kitchen() {
  return (
    <section id="kitchen" aria-labelledby="kitchen-title" className="bg-cream py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] border border-gold/25 bg-ivory shadow-lift">
              <ImageSlot
                file="10-brass-pots-thermos-cups.png"
                alt="Brass pots, thermoses and printed Keshar ceramic cups used in the kitchen package"
                width={800}
                height={1000}
                placeholderTitle="Kitchen & Crockery"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="space-y-6 lg:col-span-7">
            <SectionHeading
              id="kitchen-title"
              align="left"
              eyebrow="Kitchen & Crockery Material"
              title="Brewing and serving essentials, ready for your kitchen"
              description="The kitchen package includes the pots, pans, cups and tools needed to brew and serve Keshar tea consistently."
            />
            <Reveal className="grid grid-cols-3 gap-3 pt-2">
              {[
                ["2", "Milk pans"],
                ["2", "Thermoses"],
                ["24", "Printed ceramic cups"],
              ].map(([n, l]) => (
                <div key={l} className="rounded-2xl border border-gold/25 bg-ivory p-4 text-center">
                  <p className="font-display text-3xl font-bold text-gold">{n}</p>
                  <p className="mt-1 text-xs font-semibold leading-snug text-brown/75 sm:text-sm">{l}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>

        <ul className="mt-16 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {KITCHEN_ITEMS.map((item, i) => (
            <Reveal as="li" key={item.title} delay={(i % 3) * 70} className="card card-hover flex items-start gap-4 p-5 sm:p-6">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brown text-saffron">
                <ItemIcon name={item.icon} className="h-7 w-7" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-gold">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="font-display text-xl font-bold leading-tight text-brown sm:text-2xl">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-brown/70">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
