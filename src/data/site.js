// Single source of truth for business facts used across the site.
// Change a fact here and every page updates together.
import lifeVideo from "../assets/svc-life.mp4";
import lifePoster from "../assets/svc-life.webp";
import healthVideo from "../assets/svc-health.mp4";
import healthPoster from "../assets/svc-health.webp";
import motorVideo from "../assets/svc-motor.mp4";
import motorPoster from "../assets/svc-motor.webp";
import nonMotorVideo from "../assets/svc-nonmotor.mp4";
import nonMotorPoster from "../assets/svc-nonmotor.webp";

export const COMPANY = "Keerthi Enterprises";
export const TAGLINE = "Protect what matters most.";

export const PHONE = "+91 63098 32224";
export const TEL = "tel:+916309832224";
export const WHATSAPP = "916309832224";
export const EMAIL = "keerthienterpriseshyd1972@gmail.com";
export const HOURS = "Mon – Sat, 10:00 AM – 6:30 PM";
export const GSTIN = "36AMZPL3954H1ZC";
export const MSME = "UDYAM-TS-02-0029886";
export const FOUNDED = 2017;

export const waLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

export const STATS = {
  clients: 10000,
  years: 10,
  insurers: 20,
  hospitals: 5000,
  rating: 4.9,
};

export const OFFICES = [
  {
    id: "ecil",
    name: "Head office, ECIL",
    type: "Headquarters",
    address: "H No: 42-553/2, Flat No: 104A, 3rd Floor, Green Hills Colony, Opp: Kapra Municipal Office, Moula-ali, Hyderabad – 500062, Telangana",
    mapUrl: "https://www.google.com/maps/place/17%C2%B028'13.0%22N+78%C2%B033'58.7%22E",
    embed: "https://maps.google.com/maps?hl=en&q=17.4702873,78.5663147&t=m&z=17&output=embed",
  },
  {
    id: "gajularamaram",
    name: "Branch, Gajularamaram",
    type: "Branch office",
    address: "H.No. 266, 1st Floor, Gajularamaram Road, Near UMCC Hospital, Hyderabad – 500055",
    mapUrl: "https://www.google.com/maps?q=17.5193611,78.42775",
    embed: "https://www.google.com/maps?q=17.5193611,78.42775&z=17&output=embed",
  },
];

export const INSURERS = [
  "LIC",
  "Star Health",
  "ICICI Lombard",
  "ICICI Prudential",
  "TATA AIG",
  "HDFC Life",
  "Care Health",
  "Bajaj Allianz",
  "Royal Sundaram",
];

export const SERVICES = [
  {
    id: "life-insurance",
    name: "Life insurance",
    kicker: "Secure tomorrow",
    summary: "Term, whole life, ULIP and retirement plans that keep your family's future secure, whatever happens.",
    points: [
      { title: "Term insurance", desc: "Pure protection at a low premium" },
      { title: "Whole life", desc: "Cover that lasts a lifetime" },
      { title: "ULIP", desc: "Insurance with market-linked investment" },
      { title: "Retirement", desc: "Pension and retirement income" },
    ],
    video: lifeVideo,
    poster: lifePoster,
    pos: "center center",
  },
  {
    id: "health-insurance",
    name: "Health insurance",
    kicker: "Complete protection",
    summary: "Cashless treatment across 5,000+ network hospitals, for individuals, whole families and senior citizens.",
    points: [
      { title: "Family floater", desc: "One plan for the whole family" },
      { title: "Individual cover", desc: "Personal health protection" },
      { title: "Senior citizens", desc: "Plans designed for parents" },
      { title: "Critical illness", desc: "Lump-sum cover for major illness" },
    ],
    video: healthVideo,
    poster: healthPoster,
    pos: "center center",
  },
  {
    id: "motor-insurance",
    name: "Motor insurance",
    kicker: "Drive with confidence",
    summary: "Car, two-wheeler and commercial vehicle cover, with zero-depreciation add-ons and real help when you claim.",
    points: [
      { title: "Car insurance", desc: "Comprehensive and third-party" },
      { title: "Two-wheeler", desc: "Bikes and scooters" },
      { title: "Commercial vehicles", desc: "Goods and passenger vehicles" },
      { title: "Zero depreciation", desc: "Full claim value on parts" },
    ],
    video: motorVideo,
    poster: motorPoster,
    pos: "center center",
  },
  {
    id: "non-motor-insurance",
    name: "Business insurance",
    kicker: "Non-motor cover",
    summary: "Protection for shops, offices, factories and goods in transit, so one bad day doesn't set your business back.",
    points: [
      { title: "Property & fire", desc: "Buildings, stock and equipment" },
      { title: "Marine & cargo", desc: "Goods in transit" },
      { title: "Liability", desc: "Public, product and workmen's cover" },
      { title: "Shopkeeper's package", desc: "Multi-peril cover for shops" },
    ],
    video: nonMotorVideo,
    poster: nonMotorPoster,
    pos: "center center",
  },
];

export const TESTIMONIALS = [
  { name: "Rajesh Kumar", role: "Business owner", service: "Group health", text: "Excellent guidance on group health insurance for my team. Onboarding was smooth and claims were settled fast." },
  { name: "Priya Sharma", role: "Engineer", service: "Family health", text: "A very responsive team. They helped me choose the right family floater plan for my parents." },
  { name: "Joshua", role: "Entrepreneur", service: "Car insurance", text: "Professional and reliable. My car insurance claim was handled quickly and efficiently." },
  { name: "Sunitha Reddy", role: "Teacher", service: "Senior health", text: "They made senior citizen health insurance simple, and explained every term with remarkable patience." },
];
