// Primary domain. canbecaccounting.com redirects here (308) in Vercel.
export const SITE_URL = "https://www.canbecaccounting.com";

export const business = {
  name: "Canbec Accounting Services",
  legalName: "Canbec Accounting Services Inc.",
  tagline: "Accounting and tax, made simple.",
  phone: "+1 514 466 5758",
  phoneHref: "tel:+15144665758",
  email: "canbecservices@gmail.com",
  address: {
    street: "183-A rue Bourget",
    city: "Vaudreuil-Dorion",
    region: "QC",
    postal: "J7V 2V7",
    country: "Canada",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=183-A+rue+Bourget+Vaudreuil-Dorion+QC+J7V+2V7",
  mapsEmbed:
    "https://www.google.com/maps?q=183-A+rue+Bourget,+Vaudreuil-Dorion,+QC+J7V+2V7&output=embed",
  instagram: "https://www.instagram.com/canbecaccounting",
  hours: [
    { days: "Monday to Friday", time: "9:00 AM – 6:00 PM" },
    { days: "Saturday and Sunday", time: "Closed" },
  ],
};

export type Category = "Personal" | "Business" | "Consultation";

export type Service = {
  slug: string;
  name: string;
  duration: string;
  minutes: number;
  price: number; // CAD, 0 = free
  category: Category;
  summary: string;
  includes: string[];
  icon: IconName;
  popular?: boolean;
};

export type IconName =
  | "spark"
  | "receipt"
  | "person"
  | "briefcase"
  | "building"
  | "rocket"
  | "chat"
  | "ledger"
  | "envelope";

export const services: Service[] = [
  {
    slug: "personal-income-tax-return",
    name: "Personal Income Tax Return",
    duration: "30 min",
    minutes: 30,
    price: 60,
    category: "Personal",
    summary:
      "Preparation and filing of your federal and Quebec personal returns (T1 and TP-1).",
    includes: [
      "Federal T1 and Quebec TP-1",
      "Deductions and credits review",
      "Electronic filing",
    ],
    icon: "person",
    popular: true,
  },
  {
    slug: "free-initial-consultation",
    name: "Free initial consultation",
    duration: "30 min",
    minutes: 30,
    price: 0,
    category: "Consultation",
    summary:
      "A short intro call to understand your situation and point you to the right service.",
    includes: [
      "Discuss your needs and goals",
      "Recommend the right next step",
      "Excludes tax preparation, document review and detailed tax advice",
    ],
    icon: "spark",
    popular: true,
  },
  {
    slug: "bookkeeping-accounting",
    name: "Bookkeeping & Accounting Consultation",
    duration: "1 hr",
    minutes: 60,
    price: 80,
    category: "Business",
    summary:
      "Bookkeeping and cloud accounting for small businesses, corporations and the self-employed.",
    includes: [
      "Cloud bookkeeping setup and review",
      "Monthly and year-end records",
      "Financial statements guidance",
    ],
    icon: "ledger",
    popular: true,
  },
  {
    slug: "corporate-tax-return",
    name: "Corporate Tax Return (T2 / CO-17)",
    duration: "1 hr",
    minutes: 60,
    price: 300,
    category: "Business",
    summary:
      "Preparation and filing of your federal T2 and Quebec CO-17 corporate returns.",
    includes: [
      "Federal T2 return",
      "Quebec CO-17 return",
      "Year-end review",
    ],
    icon: "building",
  },
  {
    slug: "self-employed-income-tax",
    name: "Self-Employed Income Tax",
    duration: "1 hr",
    minutes: 60,
    price: 80,
    category: "Personal",
    summary:
      "Tax preparation for freelancers, contractors and self-employed individuals.",
    includes: [
      "Business income and expenses",
      "T2125 and Quebec equivalents",
      "Instalment guidance",
    ],
    icon: "briefcase",
  },
  {
    slug: "gst-hst-qst-filing",
    name: "GST/HST & QST Filing Consultation",
    duration: "30 min",
    minutes: 30,
    price: 0,
    category: "Business",
    summary:
      "Help with GST/HST and QST registration, filing, and questions about your tax accounts.",
    includes: [
      "Registration guidance",
      "Filing periods and deadlines",
      "Tax account questions",
    ],
    icon: "receipt",
  },
  {
    slug: "personal-tax-consultation",
    name: "Personal Tax Consultation",
    duration: "30 min",
    minutes: 30,
    price: 40,
    category: "Personal",
    summary:
      "Answers about income tax, tax notices, deductions and credits from a professional.",
    includes: [
      "Income tax questions",
      "Understanding your notices",
      "Deductions and credits",
    ],
    icon: "chat",
  },
  {
    slug: "business-registration-startup",
    name: "Business Registration & Startup Consultation",
    duration: "45 min",
    minutes: 45,
    price: 60,
    category: "Business",
    summary:
      "Guidance on registering your business in Quebec and setting up GST/HST and QST accounts.",
    includes: [
      "Choosing a business structure",
      "Registration steps in Quebec",
      "GST/HST and QST account setup",
    ],
    icon: "rocket",
  },
  {
    slug: "cra-revenu-quebec-notices",
    name: "CRA & Revenu Québec Tax Notices",
    duration: "30 min",
    minutes: 30,
    price: 50,
    category: "Personal",
    summary:
      "Review of notices and reassessments, help with outstanding returns and correcting filing errors.",
    includes: [
      "Notice and reassessment review",
      "Outstanding returns",
      "Correcting filing errors",
    ],
    icon: "envelope",
  },
];

export function formatPrice(price: number) {
  return price === 0 ? "Free" : `$${price}`;
}
