import { PACKAGE_GROUPS } from "../../data/content";
import ImageSlot from "../common/ImageSlot";
import ItemIcon from "../common/ItemIcon";
import Reveal from "../common/Reveal";
import SectionHeading from "../common/SectionHeading";

export default function Package() {
  return (
    <section id="package" aria-labelledby="package-title" className="bg-ivory py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          id="package-title"
          eyebrow="Complete Franchise Package"
          title="Everything your outlet needs, item by item"
          description="Each item in the franchise package, grouped by how it is used in your outlet."
        />

        <div className="mt-16 space-y-16">
          {PACKAGE_GROUPS.map((group, gi) => (
            <div key={group.title}>
              <Reveal className="mb-8 flex flex-col gap-1 border-b border-gold/25 pb-4">
                <h3 className="font-display text-3xl font-bold text-brown">{group.title}</h3>
                <p className="text-brown/65">{group.intro}</p>
              </Reveal>

              <ul className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                {group.items.map((item, i) => (
                  <Reveal as="li" key={item.title} delay={(i % 3) * 80} className="card card-hover flex flex-col overflow-hidden">
                    <article className="flex h-full flex-col">
                      <div className="relative aspect-[4/3] overflow-hidden border-b border-gold/15 bg-cream">
                        {item.image ? (
                          <ImageSlot
                            file={item.image.file}
                            alt={item.image.alt}
                            width={800}
                            height={600}
                            placeholderTitle={item.title}
                            priority={gi === 0 && i === 0}
                            className="transition-transform duration-700 hover:scale-105"
                            placeholder={
                              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brown text-saffron shadow-card">
                                <ItemIcon name={item.icon} className="h-8 w-8" />
                              </span>
                            }
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-cream to-ivory p-6 text-center">
                            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brown text-saffron shadow-card">
                              <ItemIcon name={item.icon} className="h-8 w-8" />
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="flex flex-1 flex-col gap-2 p-6">
                        <h4 className="font-display text-2xl font-bold leading-tight text-brown">{item.title}</h4>
                        <p className="text-[0.95rem] leading-relaxed text-brown/70">{item.description}</p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
