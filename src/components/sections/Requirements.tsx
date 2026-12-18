import { REQUIREMENTS } from "../../data/content";
import ItemIcon from "../common/ItemIcon";
import Reveal from "../common/Reveal";
import SectionHeading from "../common/SectionHeading";

const STATUS_LABEL = {
  confirmed: { text: "Confirmed", cls: "bg-saffron text-brown" },
  package: { text: "From package", cls: "bg-cream text-brown ring-1 ring-gold/40" },
  tbc: { text: "To be confirmed", cls: "border border-dashed border-brown/35 text-brown/70" },
} as const;

export default function Requirements() {
  return (
    <section id="requirements" aria-labelledby="requirements-title" className="bg-cream py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          id="requirements-title"
          eyebrow="Franchise Requirements"
          title="What your location needs"
          description="Only confirmed conditions are listed. Points marked “To be confirmed” are finalised with our team during location review."
        />

        <ul className="mt-10 flex flex-wrap justify-center gap-3 text-xs font-semibold text-brown/75" aria-label="Status legend">
          {(Object.keys(STATUS_LABEL) as (keyof typeof STATUS_LABEL)[]).map((k) => (
            <li key={k} className={`rounded-full px-3 py-1.5 ${STATUS_LABEL[k].cls}`}>
              {STATUS_LABEL[k].text}
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {REQUIREMENTS.map((group, i) => (
            <Reveal as="article" key={group.title} delay={(i % 2) * 90} className="card p-7 sm:p-8">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brown text-saffron">
                  <ItemIcon name={group.icon} className="h-6 w-6" />
                </span>
                <h3 className="font-display text-2xl font-bold text-brown">{group.title}</h3>
              </div>
              <ul className="mt-6 space-y-3">
                {group.items.map((item) => (
                  <li key={item.text} className="flex flex-col gap-2 border-b border-brown/10 pb-3 last:border-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <span className="text-[0.95rem] leading-relaxed text-brown/80">{item.text}</span>
                    <span className={`inline-flex w-fit shrink-0 rounded-full px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-wide ${STATUS_LABEL[item.status].cls}`}>
                      {STATUS_LABEL[item.status].text}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
