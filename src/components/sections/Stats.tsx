import { Building2, Map, IndianRupee, Coffee } from "lucide-react";
import { STATS } from "../../data/content";
import Reveal from "../common/Reveal";

const ICONS = [Building2, Map, IndianRupee, Coffee];

export default function Stats() {
  return (
    <section id="stats" aria-labelledby="stats-title" className="bg-brown py-16 text-ivory sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <h2 id="stats-title" className="sr-only">
          Keshar Amruttulya at a glance
        </h2>
        <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {STATS.map((s, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal as="li" key={s.label} delay={i * 90} className="group relative overflow-hidden rounded-3xl border border-saffron/20 bg-[#4a2f1d] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-saffron/60 sm:p-8">
                <span
                  aria-hidden="true"
                  className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-saffron/10 transition-transform duration-500 group-hover:scale-125"
                />
                <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-saffron text-brown">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="relative mt-6 font-display text-4xl font-bold tracking-tight text-saffron sm:text-5xl">{s.value}</p>
                <p className="relative mt-2 text-base font-bold text-ivory">{s.label}</p>
                <p className="relative mt-1 text-sm text-cream/70">{s.note}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
