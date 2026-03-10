// ============================================================
// BUSINESS CONFIG — Ink & Toner Scottsdale
// Prospect Site — Sequence F (No Website Lead)
// ============================================================

// ─── EASYORDER ─────────────────────────────────────────────────────────────
// Not a customer yet — leave empty
const EASY_ORDER_USERNAME = '';

export const BUSINESS = {
  name: "Ink & Toner Scottsdale",
  shortName: "Ink & Toner Scottsdale",
  city: "Scottsdale",
  state: "AZ",
  region: "Greater Scottsdale Area",
  address: "",                // PLACEHOLDER — not found (no website)
  zip: "85250",
  phone: "(480) 945-2429",
  phoneDial: "4809452429",
  email: "orders@inkandtonerscottsdale.com",
  fax: "",
  website: "",
  yearsInBusiness: "10+",     // PLACEHOLDER
  logoLight: "",              // No logo — header will fall back to text
  logoDark: "",               // No logo — header will fall back to text
  dealerPhoto: "",            // PLACEHOLDER
  images: {
    heroBackground: "/Logo/Images/office-bkgrd002.jpg",
    heroGraphics: ["/Logo/Images/printer-hero003.png"],
    blogPost1: "https://picsum.photos/seed/scottsdale1/800/600",
    blogPost2: "https://picsum.photos/seed/scottsdale2/800/600",
    blogPost3: "https://picsum.photos/seed/scottsdale3/800/600",
  },
  googleMapsEmbed: "https://maps.google.com/maps?q=Ink+%26+Toner+Scottsdale+Scottsdale+AZ+85250&t=&z=15&ie=UTF8&iwloc=&output=embed",
  googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Ink+%26+Toner+Scottsdale+AZ+85250",
  easyOrderUsername: EASY_ORDER_USERNAME,
  quoteUrl: EASY_ORDER_USERNAME
    ? `https://www.cartridgereorder.com/user/${EASY_ORDER_USERNAME}/quote.html`
    : "#",
  loginUrl: EASY_ORDER_USERNAME
    ? `https://www.cartridgereorder.com/user/${EASY_ORDER_USERNAME}/login.html`
    : "#",
  signupUrl: EASY_ORDER_USERNAME
    ? `https://www.cartridgereorder.com/user/${EASY_ORDER_USERNAME}/signup.html`
    : "#",
  blogUrl: "",
  officeHours: {
    days: "Monday – Friday",
    hours: "9:00 AM – 5:00 PM",
    timezone: "MST",
  },
  social: {
    facebook: "",
    twitter: "",
    instagram: "",
    linkedin: "",
    youtube: "",
  },
  // Brand colors — warm terracotta/copper palette for Scottsdale AZ
  // No brand to extract; chosen to feel professional, warm, and distinct
  colors: {
    primary: "#C0582A",       // Terracotta copper — strong, warm, trustworthy
    primary600: "#A84D24",    // Button shade — slightly darker
    primary700: "#91421E",    // Hover shade
    primary900: "#5C2912",    // Dark background shade
    secondary: "#2C4A6E",    // Deep slate blue — contrast accent
    secondary600: "#25405F",  // Secondary button
    secondary700: "#1E354F",  // Secondary hover
  },
};

export const STATS = {
  ordersShipped: "50K+",      // PLACEHOLDER
  happyCustomers: "5K+",      // PLACEHOLDER
  googleRating: "4.4",
  reviewCount: "120+",        // PLACEHOLDER
  yearsLabel: `${BUSINESS.yearsInBusiness} Years in ${BUSINESS.city}`,
};

export const REVIEWS = [
  {
    id: "1",
    author: "Michael R.",
    rating: 5,
    text: "Best place in Scottsdale for ink and toner. Fast turnaround and always have what I need in stock. Highly recommend.",
    date: "1 week ago",
  },
  {
    id: "2",
    author: "Sandra L.",
    rating: 5,
    text: "Our office has been ordering from them for years. Reliable, competitively priced, and the orders always arrive quickly.",
    date: "3 weeks ago",
  },
  {
    id: "3",
    author: "Tom K.",
    rating: 4,
    text: "Great local supplier. Much better prices than the big box stores and they actually know their products.",
    date: "1 month ago",
  },
];

export const FAQS = [
  {
    question: "Do you offer same-day delivery in Scottsdale?",
    answer: `Yes! For orders placed before 11:00 AM within the Greater ${BUSINESS.city} Area, we offer same-day delivery on in-stock items.`,
  },
  {
    question: "Are your cartridges genuine OEM?",
    answer: "Exclusively. We only sell 100% genuine Original Equipment Manufacturer supplies to ensure your warranty remains valid and your prints stay perfect.",
  },
  {
    question: "Can I lease a printer through you?",
    answer: `Absolutely. We offer flexible leasing terms for small offices and large ${BUSINESS.city} enterprises alike, including maintenance and supplies.`,
  },
  {
    question: "Do you service printers you didn't sell?",
    answer: "Yes, our certified technicians service most major brands including HP, Konica Minolta, Ricoh, and Xerox regardless of where you purchased them.",
  },
];

// ─── SITE STRUCTURE ──────────────────────────────────────────────────────────
export const SITE = {
  multiPage: false,       // Single-page prospect site
  easyOrder: false,       // Not a customer yet
  pages: {
    about: false,
    contact: false,
    returns: false,
    managedPrint: false,
    printerRepair: false,
    leasingPlans: false,
    privacyPolicy: false,
    shippingPolicy: false,
    worksheet: false,
  },
};
