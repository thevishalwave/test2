import {
  Award,
  BadgeCheck,
  BadgeIndianRupee,
  Coffee,
  CookingPot,
  Droplets,
  FileText,
  Flame,
  Frame,
  Handshake,
  Layers,
  Leaf,
  Megaphone,
  MessagesSquare,
  MapPin,
  MonitorPlay,
  Plug,
  Rocket,
  Ruler,
  ScrollText,
  Scale,
  Send,
  Soup,
  Store,
  Table,
  Utensils,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

/* Explicit icon map keeps the bundle tree-shaken (no wildcard imports). */
const ICONS: Record<string, LucideIcon> = {
  Award,
  BadgeCheck,
  BadgeIndianRupee,
  Coffee,
  CookingPot,
  Droplets,
  FileText,
  Flame,
  Frame,
  Handshake,
  Layers,
  Leaf,
  Megaphone,
  MessagesSquare,
  MapPin,
  MonitorPlay,
  Plug,
  Rocket,
  Ruler,
  ScrollText,
  Scale,
  Send,
  Soup,
  Store,
  Table,
  Utensils,
  Wrench,
  Zap,
};

type ItemIconProps = {
  name: string;
  className?: string;
  strokeWidth?: number;
};

export default function ItemIcon({ name, className = "h-8 w-8", strokeWidth = 1.7 }: ItemIconProps) {
  const Icon = ICONS[name] ?? Coffee;
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
