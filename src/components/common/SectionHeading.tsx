import Reveal from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  id?: string;
};

export default function SectionHeading({ eyebrow, title, description, align = "center", light = false, id }: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto text-center items-center" : "text-left items-start";
  return (
    <Reveal className={`flex max-w-3xl flex-col gap-4 ${alignment}`}>
      <span className={`eyebrow ${light ? "!text-saffron" : ""} ${align === "center" ? "justify-center" : ""}`}>{eyebrow}</span>
      <h2 id={id} className={`section-title ${light ? "!text-ivory" : ""}`}>
        {title}
      </h2>
      {description && <p className={`lead ${light ? "!text-cream/85" : ""}`}>{description}</p>}
    </Reveal>
  );
}
