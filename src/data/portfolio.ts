export const CONTACT = {
  email: "soumyadipmaiti76@gmail.com",
  whatsappNumber: "919800221680",
  whatsappLink: "https://wa.me/919800221680",
  github: "https://github.com/soumyadipmaiti-svg",
  linkedin: "https://www.linkedin.com/in/soumyadip-maiti-66820642b",
};

export type Service = {
  id: string;
  index: string;
  kicker: string;
  title: string;
  tagline: string;
  items: string[];
  icon: "web" | "android" | "ai" | "lab" | "ui" | "mvp";
};

export const SERVICES: Service[] = [
  {
    id: "web",
    index: "01",
    kicker: "01 / WEB",
    title: "Web Development",
    tagline: "Your idea deserves a better home on the internet.",
    items: ["Portfolio websites", "Business websites", "Landing pages", "Responsive websites", "Frontend development", "Full-stack web projects where feasible"],
    icon: "web",
  },
  {
    id: "android",
    index: "02",
    kicker: "02 / ANDROID",
    title: "Android App Development",
    tagline: "From app idea to actual app. Let's cook.",
    items: ["Android applications", "Utility apps", "Productivity applications", "Mobile interfaces", "API-integrated applications"],
    icon: "android",
  },
  {
    id: "ai",
    index: "03",
    kicker: "03 / AI",
    title: "AI-Powered Applications",
    tagline: "Let's give your ideas a brain.",
    items: ["AI-powered applications", "Chatbot interfaces"],
    icon: "ai",
  },
  {
    id: "lab",
    index: "04",
    kicker: "04 / LAB",
    title: "Vibe Coding & Custom Tools",
    tagline: "Crazy idea? Even better.",
    items: ["Custom web tools", "Personal productivity applications", "Experimental software", "Developer utilities", "Interactive applications", "Rapid prototypes"],
    icon: "lab",
  },
  {
    id: "ui",
    index: "05",
    kicker: "05 / UI",
    title: "UI/UX & Frontend Development",
    tagline: "Making the internet look less boring.",
    items: ["Modern interfaces", "Creative landing pages", "Responsive UI", "Interactive components", "Smooth animations", "Website redesigns"],
    icon: "ui",
  },
  {
    id: "mvp",
    index: "06",
    kicker: "06 / MVP",
    title: "Custom Software & MVPs",
    tagline: "Your next big idea starts somewhere.",
    items: ["Custom applications", "Startup MVPs", "Software prototypes", "Personal digital tools", "Small-scale software solutions"],
    icon: "mvp",
  },
];

export type Certificate = {
  id: string;
  title: string;
  bookTitle: string;
  bookSubtitle: string;
  bookLabel: string;
  issuer: string;
  date: string;
  credentialId?: string;
  verifyUrl?: string;
  image: string;
  pdf?: string;
  spineColor: string;
  textColor: string;
  coverColor: string;
  coverArtVariant: number;
};

/**
 * Certificate library. Add a new certificate here and it appears on the bookshelf,
 * in the modal and in the accessible certificate list. Use real details only.
 */
export const CERTIFICATES: Certificate[] = [
  {
    id: "web-dev",
    title: "Ultimate Web Development Course 2026 - Build Modern Websites",
    bookTitle: "Web Development",
    bookSubtitle: "CodeWithHarry · 2026",
    bookLabel: "CERTIFICATE 01 / CODEWITHHARRY",
    issuer: "CodeWithHarry",
    date: "26 Dec 2026",
    credentialId: "CWH-THE-ULTIMATE-WEB-DEV-COURSE-YUG5PIW9",
    image: "/certificates/web-dev-certificate.jpg",
    pdf: "/certificates/web-dev-certificate.pdf",
    spineColor: "#3A1626",
    textColor: "#F4F4F4",
    coverColor: "#481B2B",
    coverArtVariant: 0,
  },
  {
    id: "ai-workshop",
    title: "AI Tools & Claude Workshop",
    bookTitle: "AI Tools & Claude",
    bookSubtitle: "be10X · 2026",
    bookLabel: "CERTIFICATE 02 / BE10X",
    issuer: "be10X",
    date: "17 Dec 2026",
    image: "/certificates/ai-workshop-certificate.jpg",
    pdf: "/certificates/ai-workshop-certificate.pdf",
    spineColor: "#241A2E",
    textColor: "#F4F4F4",
    coverColor: "#2C1B38",
    coverArtVariant: 2,
  },
];
