import { GALLERY } from "../../data/content";
import ImageSlot from "../common/ImageSlot";
import Reveal from "../common/Reveal";
import SectionHeading from "../common/SectionHeading";

export default function Gallery() {
  return (
    <section id="gallery" aria-labelledby="gallery-title" className="bg-ivory py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          id="gallery-title"
          eyebrow="Brand & Outlet Gallery"
          title="Our outlet and brand, in pictures"
          description="Photographs of the Keshar storefront and brand creatives. Every image shown here is a real, supplied Keshar photograph."
        />

        <ul className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {GALLERY.map((item, i) => (
            <Reveal as="li" key={item.file} delay={(i % 3) * 80} className={`group ${i === 0 ? "col-span-2 lg:col-span-1 lg:row-span-2" : ""}`}>
              <figure className="card card-hover h-full overflow-hidden">
                <div className={`relative overflow-hidden bg-cream ${i === 0 ? "aspect-[4/3] lg:aspect-auto lg:h-full" : "aspect-[4/5]"}`}>
                  <ImageSlot
                    folder="gallery"
                    file={item.file}
                    alt={item.alt}
                    width={800}
                    height={1000}
                    placeholderTitle={item.title}
                    className="transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-ivory/95 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wider text-brown shadow-card">
                    {item.category}
                  </span>
                </div>
                <figcaption className="p-4 sm:p-5">
                  <p className="font-display text-lg font-bold leading-tight text-brown sm:text-xl">{item.title}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
