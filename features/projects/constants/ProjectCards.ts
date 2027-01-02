import type { CardColors, CardPreset } from "../types/Projects";

/** The number a preset's own `image` goes by, before the gallery's 1, 2, 3… */
export const PRESET_PICTURE = 0;

/** How each project's card looks on the home page, until it is saved from the
 *  admin panel: from then on the panel's values win (`cardSettings()` in
 *  utils/ProjectCards.ts). New projects don't belong here; add them there. */
export const projectCardPresets: Record<string, CardPreset> = {
  "wafa-card": {
    order: 1,
    size: "wide",
    from: "#f9c44a",
    to: "#ee9f1c",
    text: "dark",
    tagline: {
      ar: "منصة ولاء رقمية بتطبيقين للتجار والزبائن",
      en: "A digital loyalty platform with apps for merchants and customers",
    },
  },
  "dur-jewels": {
    order: 2,
    size: "half",
    from: "#6b4a86",
    to: "#2f1a45",
    text: "light",
    tagline: {
      ar: "متجر لعلامة مجوهرات فاخرة",
      en: "A store for a luxury jewellery brand",
    },
  },
  "ego-delivery": {
    order: 3,
    size: "half",
    from: "#ffe04a",
    to: "#f5c400",
    text: "dark",
    tagline: {
      ar: "إدارة الطلبات والكباتن من مكان واحد",
      en: "Orders and drivers managed in one place",
    },
  },
  "karim-tourism": {
    order: 4,
    size: "half",
    from: "#2c72c4",
    to: "#123f80",
    text: "light",
    tagline: {
      ar: "برامج سياحية ووجهات في روسيا",
      en: "Tour programmes and destinations in Russia",
    },
  },
  "jeeda-portfolio": {
    order: 5,
    size: "half",
    from: "#d92a48",
    to: "#7d0d22",
    text: "light",
    image: "/jeeda-screen.webp",
    tagline: {
      ar: "بورتفوليو لمصممة غرافيك",
      en: "A graphic designer’s portfolio",
    },
  },
  "aldek-trading-company": {
    order: 6,
    size: "wideReverse",
    from: "#dcb878",
    to: "#b08a4a",
    text: "dark",
    tagline: {
      ar: "15 علامة تجارية ضمن خمسة مجالات عمل",
      en: "15 brands across five business lines",
    },
  },
  carhub: {
    order: 7,
    size: "wide",
    from: "#4a6cf5",
    to: "#1c35a8",
    text: "light",
    tagline: {
      ar: "بحث وحجز سيارات للإيجار",
      en: "Find and book rental cars",
    },
  },
  "learn-english-without-limits": {
    order: 8,
    size: "third",
    from: "#2b25a0",
    to: "#0b0752",
    text: "light",
    tagline: {
      ar: "موقع لمعهد لغة إنجليزية",
      en: "A site for an English language school",
    },
  },
  alhakim: {
    order: 9,
    size: "third",
    from: "#0a7fd6",
    to: "#064a85",
    text: "light",
    tagline: {
      ar: "منصة للخدمات الطبية",
      en: "A platform for medical services",
    },
  },
  cyborg: {
    order: 10,
    size: "third",
    from: "#d9508c",
    to: "#5d1a6b",
    text: "light",
    tagline: {
      ar: "منصة ألعاب وبث مباشر",
      en: "A gaming and streaming site",
    },
  },
  "elevate-digital-design": {
    order: 11,
    size: "third",
    from: "#ffab85",
    to: "#f27443",
    text: "dark",
    tagline: {
      ar: "موقع لوكالة تصميم رقمي",
      en: "A digital design agency site",
    },
  },
  "malware-detector": {
    order: 12,
    size: "third",
    from: "#3a3344",
    to: "#17121d",
    text: "light",
    tagline: {
      ar: "فحص الملفات بالذكاء الاصطناعي",
      en: "File scanning with machine learning",
    },
  },
  sumz: {
    order: 13,
    size: "third",
    from: "#ffc766",
    to: "#f59a23",
    text: "dark",
    tagline: {
      ar: "تلخيص المقالات بالذكاء الاصطناعي",
      en: "AI article summaries",
    },
  },
};

/** For a project with no colours of its own yet. */
export const fallbackCardColors: CardColors[] = [
  { from: "#7a3fc4", to: "#3a1470", text: "light" },
  { from: "#12907f", to: "#074a44", text: "light" },
  { from: "#ffc766", to: "#f59a23", text: "dark" },
  { from: "#3f6fd8", to: "#173a8c", text: "light" },
  { from: "#d9508c", to: "#5d1a6b", text: "light" },
  { from: "#ffab85", to: "#f27443", text: "dark" },
];
