import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "../../data/content";
import Reveal from "../common/Reveal";
import SectionHeading from "../common/SectionHeading";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-cream py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-4xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          id="faq-title"
          eyebrow="Frequently Asked Questions"
          title="Answers before you apply"
          description="Quick answers about the investment, package, process, training, location, equipment and support."
        />

        <Reveal className="mt-12 divide-y divide-brown/10 overflow-hidden rounded-[1.75rem] border border-gold/25 bg-ivory shadow-card">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;
            const btnId = `faq-btn-${i}`;
            const panelId = `faq-panel-${i}`;
            return (
              <div key={item.q}>
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-cream/50 sm:px-7 sm:py-6"
                  >
                    <span className={`font-display text-lg font-bold leading-snug transition-colors sm:text-xl ${isOpen ? "text-gold" : "text-brown"}`}>
                      {item.q}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen ? "rotate-180 bg-saffron text-brown" : "bg-cream text-brown"
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown className="h-5 w-5" />
                    </span>
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={btnId} hidden={!isOpen} className="px-5 pb-6 sm:px-7">
                  <p className="text-[0.97rem] leading-relaxed text-brown/75">{item.a}</p>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
