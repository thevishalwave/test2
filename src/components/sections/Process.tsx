import { ArrowRight } from "lucide-react";
import { PROCESS_STEPS } from "../../data/content";
import ItemIcon from "../common/ItemIcon";
import Reveal from "../common/Reveal";
import SectionHeading from "../common/SectionHeading";

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="bg-ivory py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          id="process-title"
          eyebrow="Franchise Booking Process"
          title="Seven clear steps from enquiry to launch"
          description="A simple, guided path so you always know what happens next."
        />

        <ol className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {PROCESS_STEPS.map((step, i) => (
            <Reveal as="li" key={step.title} delay={(i % 4) * 80} className="card card-hover relative flex flex-col gap-4 p-7">
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-saffron text-brown">
                  <ItemIcon name={step.icon} className="h-6 w-6" />
                </span>
                <span className="font-display text-4xl font-bold text-gold/35" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">Step {i + 1}</p>
                <h3 className="mt-1 font-display text-2xl font-bold leading-tight text-brown">{step.title}</h3>
              </div>
              <p className="text-[0.95rem] leading-relaxed text-brown/70">{step.description}</p>
              {i < PROCESS_STEPS.length - 1 && (
                <ArrowRight aria-hidden="true" className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-saffron xl:block" />
              )}
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-12 flex flex-col items-center gap-4 rounded-3xl bg-brown px-6 py-8 text-center text-ivory sm:flex-row sm:justify-between sm:text-left">
          <p className="font-display text-2xl font-semibold">Ready to take Step 1?</p>
          <a href="#enquiry" className="btn-primary w-full sm:w-auto">
            Submit Enquiry
          </a>
        </Reveal>
      </div>
    </section>
  );
}
