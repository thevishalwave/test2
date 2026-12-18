import { KesharMark } from "../common/Icons";

type LogoProps = {
  onDark?: boolean;
  className?: string;
};

/**
 * Keshar Amruttulya wordmark. Replace the mark/wordmark with the official logo file
 * (e.g. public/images/logo-keshar.png) once supplied.
 */
export default function Logo({ onDark = false, className = "" }: LogoProps) {
  const text = onDark ? "text-cream" : "text-brown";
  const sub = onDark ? "text-saffron" : "text-gold";
  return (
    <a href="#home" aria-label="Keshar Amruttulya – back to top" className={`group flex items-center gap-2.5 rounded-xl ${className}`}>
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-saffron text-brown shadow-[0_8px_18px_-8px_rgb(230_168_23/0.9)] transition-transform duration-300 group-hover:-rotate-6">
        <KesharMark className="h-8 w-8" />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.6rem] font-bold tracking-tight ${text}`}>Keshar</span>
        <span className={`mt-1 text-[0.62rem] font-extrabold uppercase tracking-[0.2em] ${sub}`}>Amruttulya · Gud Ki Chai</span>
      </span>
    </a>
  );
}
