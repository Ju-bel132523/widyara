export type Lang = "id" | "en";

export const CONTACT_WA = "085283212487";
export const CONTACT_WA_INTL = "6285283212487";

export const TRANSLATIONS = {
  id: {
    nav: {
      home: "Beranda",
      demo: "Demo",
      services: "Layanan",
      contact: "Kontak",
    },
    hero: {
      badge: "Solusi Web, AI & Sistem Bisnis",
      title: "Bangun produk digital & sistem operasional yang rapi.",
      subtitle:
        "Layanan pengembangan website, AI chatbot, dan aplikasi kasir/manajemen berbasis cloud untuk bisnis lokal maupun klien internasional.",
      ctaPrimary: "Coba Demo Interaktif",
      ctaSecondary: "Konsultasi WhatsApp",
    },
    footer: {
      desc: "Widyara Digital Solusindo — Web development, AI automation, dan sistem manajemen bisnis.",
      rights: "Hak cipta dilindungi.",
    },
  },
  en: {
    nav: {
      home: "Home",
      demo: "Demo",
      services: "Services",
      contact: "Contact",
    },
    hero: {
      badge: "Web, AI & Business Systems",
      title: "Build clean digital products & reliable operations.",
      subtitle:
        "Web development, AI chatbots, and cloud point-of-sale or management systems for local businesses and international clients.",
      ctaPrimary: "Try Interactive Demo",
      ctaSecondary: "Chat on WhatsApp",
    },
    footer: {
      desc: "Widyara Digital Solusindo — Web development, AI automation, and business management systems.",
      rights: "All rights reserved.",
    },
  },
} as const;
