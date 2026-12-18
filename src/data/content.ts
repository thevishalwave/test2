/* ──────────────────────────────────────────────────────────────
   Keshar Amruttulya – single source of verified business content.
   Only confirmed details are listed here. Anything not yet confirmed
   is marked "To be confirmed" in the UI (see Requirements section).
   ────────────────────────────────────────────────────────────── */

export const BRAND = {
  name: "Keshar Amruttulya",
  tagline: "Tea that inspires growth, values that build trust.",
  business: "Gud Ki Chai Franchise",
  outlets: "512+",
  states: "12+",
  investment: "₹2,55,000 + GST",
  hindiLine: "केशर का स्वाद खास… अपनेपन का एहसास!",
  hindiTagline: "अमृततुल्य गुळाची चाय",
};

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Why Us", href: "#why-keshar" },
  { label: "Investment", href: "#investment" },
  { label: "Process", href: "#process" },
  { label: "Gallery", href: "#gallery" },
  { label: "FAQ", href: "#faq" },
] as const;

/* WhatsApp number from the official "For Franchise" lines on brand creatives */
export const WHATSAPP_NUMBER = "919016100100";

export const CONTACTS = {
  phones: [
    { display: "+91 90161 00100", tel: "+919016100100" },
    { display: "+91 90400 52005", tel: "+919040052005" },
    { display: "+91 99700 91128", tel: "+919970091128" },
  ],
  instagram: {
    handle: "@kesher_amruttulya_rendal",
    url: "https://www.instagram.com/kesher_amruttulya_rendal/",
  },
};

export const STATS = [
  { value: "512+", label: "Franchise Outlets", note: "Across the network" },
  { value: "12+", label: "States", note: "Geographical presence" },
  { value: "₹2,55,000", label: "Franchise Investment", note: "Plus GST" },
  { value: "9", label: "Menu Products", note: "Chai, coffee & cold drinks" },
];

export type ProductIconName = "Coffee" | "Leaf" | "Citrus" | "CupSoda" | "GlassWater" | "Milk";

export const PRODUCTS: {
  name: string;
  price: number;
  category: "Chai" | "Coffee" | "Cold Drinks";
  note: string;
  icon: ProductIconName;
}[] = [
  { name: "Gud Ki Chai", price: 10, category: "Chai", note: "Naturally sweet, made with gud (jaggery)", icon: "Coffee" },
  { name: "Masala Chai", price: 10, category: "Chai", note: "Classic spiced chai", icon: "Leaf" },
  { name: "Lemon Tea", price: 15, category: "Chai", note: "Light and tangy lemon tea", icon: "Citrus" },
  { name: "Hot Coffee", price: 20, category: "Coffee", note: "Served hot", icon: "Coffee" },
  { name: "Black Tea", price: 10, category: "Chai", note: "Plain brewed black tea", icon: "Leaf" },
  { name: "Black Coffee", price: 15, category: "Coffee", note: "Strong, unsweetened coffee", icon: "Coffee" },
  { name: "Lemon Iced Tea", price: 30, category: "Cold Drinks", note: "Chilled iced tea with lemon", icon: "CupSoda" },
  { name: "Lassi", price: 30, category: "Cold Drinks", note: "Traditional creamy lassi", icon: "GlassWater" },
  { name: "Cold Coffee", price: 40, category: "Cold Drinks", note: "Chilled coffee", icon: "Milk" },
];

export type PackageItem = {
  title: string;
  description: string;
  icon: string; // lucide icon name, used as the fallback visual
  image?: { file: string; alt: string };
};

/* Section 07 – Complete Franchise Package (grouped as per supplied material list) */
export const PACKAGE_GROUPS: { title: string; intro: string; items: PackageItem[] }[] = [
  {
    title: "Service Counter & Kitchen Setup",
    intro: "The core outlet setup for brewing and serving.",
    items: [
      {
        title: "8-Foot Service Counter",
        description: "Main service counter for your outlet.",
        icon: "Store",
        image: { file: "02-eight-foot-service-counter.png", alt: "Keshar 8-foot service counter" },
      },
      {
        title: "Single-Burner Gas Range",
        description: "Single-burner gas range for brewing.",
        icon: "Flame",
        image: { file: "03-single-burner-gas-range.png", alt: "Single-burner gas range for Keshar outlet" },
      },
      {
        title: "Single Wash Basin",
        description: "Single wash basin for outlet hygiene.",
        icon: "Droplets",
        image: { file: "04-single-wash-basin.png", alt: "Single wash basin for Keshar outlet" },
      },
      {
        title: "1.5 × 1.5 Table",
        description: "Stainless steel preparation table.",
        icon: "Table",
        image: { file: "05-stainless-steel-prep-table.png", alt: "Stainless steel preparation table, 1.5 by 1.5" },
      },
      {
        title: "Four Serving Trays",
        description: "Set of four serving trays.",
        icon: "Layers",
        image: { file: "06-four-serving-trays.png", alt: "Set of four serving trays" },
      },
    ],
  },
  {
    title: "Branding & Signage",
    intro: "Visibility materials that make your outlet recognisable.",
    items: [
      {
        title: "4 × 8 LED Acrylic Board",
        description: "Illuminated acrylic signboard for outlet branding.",
        icon: "Megaphone",
        image: { file: "07-blank-illuminated-acrylic-sign.png", alt: "Blank illuminated acrylic sign, 4 by 8" },
      },
      {
        title: "Scrolling LED Display",
        description: "Scrolling LED display for promotions.",
        icon: "MonitorPlay",
        image: { file: "08-scrolling-led-display.png", alt: "Scrolling LED display board" },
      },
      {
        title: "Menu Card",
        description: "Printed menu card for your counter.",
        icon: "ScrollText",
      },
      {
        title: "Tea Benefits Print",
        description: "Printed tea benefits poster.",
        icon: "Leaf",
      },
      {
        title: "Six-Piece Frame Set",
        description: "Set of six frames for outlet display.",
        icon: "Frame",
      },
    ],
  },
  {
    title: "Brand Mascot",
    intro: "A signature Keshar presence for every franchise outlet.",
    items: [
      {
        title: "Keshar Brand Statue",
        description: "Keshar brand mascot statue.",
        icon: "Award",
        image: { file: "09-keshar-brand-mascot-statue.png", alt: "Keshar brand mascot statue" },
      },
    ],
  },
];

/* Section 08 – Kitchen & crockery material */
export const KITCHEN_ITEMS: PackageItem[] = [
  { title: "Brass Pots", description: "Traditional brass pots for brewing.", icon: "Soup" },
  { title: "Two Milk Pans", description: "Pair of milk pans.", icon: "CookingPot" },
  { title: "Two Thermoses", description: "Pair of thermoses to keep tea warm.", icon: "Coffee" },
  { title: "24 Printed Ceramic Cups", description: "24 ceramic cups with the Keshar print.", icon: "Coffee" },
  { title: "Electronic Stove", description: "Electronic stove for your kitchen.", icon: "Zap" },
  { title: "Measuring Equipment", description: "Measuring tools for consistent recipes.", icon: "Scale" },
  { title: "Gas Lighter", description: "Gas lighter for the burner.", icon: "Flame" },
  { title: "Tongs", description: "Kitchen tongs for handling.", icon: "Utensils" },
  { title: "Ladle", description: "Ladle for serving.", icon: "Soup" },
];

/* Section 09 – Booking process */
export const PROCESS_STEPS = [
  { title: "Submit Enquiry", description: "Share your details through the enquiry form or on WhatsApp.", icon: "Send" },
  { title: "Initial Discussion", description: "Our team walks you through the franchise concept and package.", icon: "MessagesSquare" },
  { title: "Documentation", description: "Submit the documents our team asks for.", icon: "FileText" },
  { title: "Location Review", description: "Your proposed outlet location is reviewed by our team.", icon: "MapPin" },
  { title: "Agreement & Payment", description: "Franchise agreement signed and investment of ₹2,55,000 + GST paid.", icon: "Handshake" },
  { title: "Outlet Setup", description: "Package equipment and branding are set up at your outlet.", icon: "Wrench" },
  { title: "Training & Launch", description: "Training followed by your outlet launch.", icon: "Rocket" },
];

/* Section 10 – Requirements. Status: "confirmed" | "package" (derived from package list) | "tbc" (to be confirmed) */
export const REQUIREMENTS: {
  title: string;
  icon: string;
  items: { text: string; status: "confirmed" | "package" | "tbc" }[];
}[] = [
  {
    title: "Location",
    icon: "MapPin",
    items: [
      { text: "Every proposed location is reviewed by our team before agreement.", status: "confirmed" },
      { text: "Exact location criteria are shared during the initial discussion.", status: "tbc" },
    ],
  },
  {
    title: "Space",
    icon: "Ruler",
    items: [
      { text: "Counter space for the 8-foot service counter.", status: "package" },
      { text: "Room for the 1.5 × 1.5 table, wash basin and gas range.", status: "package" },
      { text: "Minimum outlet area to be confirmed at location review.", status: "tbc" },
    ],
  },
  {
    title: "Basic Facilities",
    icon: "Plug",
    items: [
      { text: "Gas connection for the single-burner gas range.", status: "package" },
      { text: "Water supply point for the single wash basin.", status: "package" },
      { text: "Electricity for the electronic stove and LED displays.", status: "package" },
    ],
  },
  {
    title: "Eligibility & Conditions",
    icon: "BadgeCheck",
    items: [
      { text: "Franchise investment: ₹2,55,000 + GST.", status: "confirmed" },
      { text: "Franchise agreement and documentation are required before launch.", status: "confirmed" },
      { text: "Eligibility criteria to be confirmed by the franchise team.", status: "tbc" },
    ],
  },
];

/* Section 12 – FAQ */
export const FAQS = [
  {
    q: "What is the franchise investment?",
    a: "The franchise investment is ₹2,55,000 + GST. Applicable GST is charged over and above the investment amount. Our team explains the full details during the initial discussion.",
  },
  {
    q: "What is included in the franchise package?",
    a: "The package includes an 8-foot service counter, a single-burner gas range, a single wash basin, a 1.5 × 1.5 table, four serving trays, a 4 × 8 LED acrylic board, a scrolling LED display, a menu card, a tea benefits print, a six-piece frame set and the Keshar brand statue. The kitchen and crockery material includes brass pots, two milk pans, two thermoses, 24 printed ceramic cups, an electronic stove, measuring equipment, a gas lighter, tongs and a ladle.",
  },
  {
    q: "What is the application process?",
    a: "The process has seven steps: Submit Enquiry, Initial Discussion, Documentation, Location Review, Agreement & Payment, Outlet Setup, and Training & Launch. You can start by submitting the enquiry form or messaging us on WhatsApp.",
  },
  {
    q: "What training do I receive?",
    a: "Training is part of Step 7, Training & Launch, before your outlet opens. Our team shares the training schedule and details with you during the process.",
  },
  {
    q: "How is the outlet location decided?",
    a: "Every location is reviewed by our team as part of Step 4. Share your city and state in the enquiry form and our team will guide you on the location requirements.",
  },
  {
    q: "What equipment comes with the franchise?",
    a: "The package covers the service counter, gas range, wash basin, table, serving trays, LED and signage material, the brand statue, and the complete kitchen and crockery set. Full details are in the Package and Kitchen sections of this page.",
  },
  {
    q: "What kind of franchise support is offered?",
    a: "Our team supports you from enquiry to launch: the initial discussion, documentation, location review, outlet setup and training. For any query, reach us on the franchise WhatsApp number.",
  },
];

export const INDIAN_STATES = [
  "Andaman and Nicobar Islands",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh",
  "Lakshadweep",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

/* Section 11 – Gallery. Real supplied photographs only. */
export const GALLERY = [
  { file: "outlet-storefront.jpg", category: "Storefront", title: "Keshar outlet storefront", alt: "Keshar Amruttulya outlet storefront with team and signboard" },
  { file: "brand-tea-time.jpg", category: "Brand", title: "It's Tea Time", alt: "Keshar tea served in a cream cup with the Keshar logo" },
  { file: "brand-gud-chai-pour.jpg", category: "Brand", title: "Gud ki chai, poured fresh", alt: "Golden Keshar gud ki chai being poured into a white cup" },
  { file: "brand-coffee-mug.jpg", category: "Brand", title: "Keshar coffee mug", alt: "White Keshar branded mug with coffee beans" },
  { file: "brand-mug-logo.jpg", category: "Brand", title: "Keshar brand mug", alt: "Keshar branded ceramic cup on a golden background" },
];
