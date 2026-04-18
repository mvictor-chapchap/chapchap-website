import overviewImage from "../assets/screenshots/app-overview.png";
import salesImage from "../assets/screenshots/sales-screen.png";
import expensesImage from "../assets/screenshots/expenses-screen.png";
import paymentsImage from "../assets/screenshots/payments-screen.png";
import shopSceneImage from "../assets/illustrations/shop-scene.svg";

export const landingContent = {
  navLinks: [
    { id: "why", label: "Why CHAP CHAP" },
    { id: "features", label: "Features" },
    { id: "how-it-works", label: "How it works" },
    { id: "pricing", label: "Pricing" },
    { id: "contact", label: "Contact" },
  ],
  ctas: {
    startFree: "#pricing",
    downloadApp: "#get-app",
    openWebApp: "#get-app",
    whatsapp: "https://wa.me/256700000000",
    email: "mailto:hello@chapchapshop.com",
    phone: "tel:+256700000000",
  },
  hero: {
    eyebrow: "Built for fast-moving shops and agents",
    title: "Run your shop faster.",
    description:
      "CHAP CHAP brings sales, purchases, expenses, credit, and activity tracking into one simple experience for busy merchants.",
    primaryCta: "Download App",
    secondaryCta: "Open Web App",
    badge: "Start free and upgrade later",
    shopSceneImage,
    imageNote: "Hero retail photo slot ready for a final real-shop image replacement.",
  },
  stats: [
    {
      label: "Onboarded agents",
      value: 2500,
      suffix: "+",
      placeholder: true,
    },
    {
      label: "Active merchants",
      value: 12000,
      suffix: "+",
      placeholder: true,
    },
    {
      label: "Daily logs captured",
      value: 85000,
      suffix: "+",
      placeholder: true,
    },
  ],
  partners: [
    {
      name: "Interswitch",
      short: "IS",
      slug: "interswitch",
      tagline: "Payments and transaction infrastructure",
    },
    {
      name: "MTN",
      short: "MTN",
      slug: "mtn",
      tagline: "Mobile money and telecom reach",
    },
    {
      name: "Airtel",
      short: "ATL",
      slug: "airtel",
      tagline: "Connectivity and merchant access",
    },
  ],
  gains: [
    {
      title: "Sell quickly without losing track",
      body: "Capture cash, credit, and supplier payments in seconds so the queue keeps moving.",
    },
    {
      title: "Know where the money is going",
      body: "Keep purchases and expenses in one place for a cleaner view of business performance.",
    },
    {
      title: "Stay ready for the next step",
      body: "Give agents and shop owners a shared system that feels simple on mobile and powerful on web.",
    },
  ],
  featureHighlights: [
    {
      title: "Sales",
      description: "Make sales fast and track totals in real time.",
    },
    {
      title: "Purchases",
      description: "Record stock coming in and keep supplier activity organized.",
    },
    {
      title: "Expenses",
      description: "Log business costs the moment they happen.",
    },
    {
      title: "Transactions logging",
      description: "Keep every customer and supplier movement searchable and easy to review.",
    },
    {
      title: "Activity summary",
      description: "See the business story at a glance with daily summaries and snapshots.",
    },
    {
      title: "Credit management",
      description: "Track who owes what and what has already been recovered.",
    },
  ],
  steps: [
    {
      title: "Register",
      description: "Set up the shop profile and invite the people who will use the system.",
    },
    {
      title: "Get onto the app",
      description: "Download the mobile app or open the web workspace and sign in immediately.",
    },
    {
      title: "Make sale",
      description: "Start recording cash or credit transactions with the first customer.",
    },
    {
      title: "Record expenses",
      description: "Log shop costs and supplier payments to keep the business picture complete.",
    },
  ],
  showcase: [
    {
      title: "Payments made easy",
      description: "One place for the shop to accept, record, and follow money clearly.",
      image: overviewImage,
      accent: "Soft launch",
    },
    {
      title: "Sales tracking made simple",
      description: "Clear daily totals and quick actions help owners stay focused on selling.",
      image: salesImage,
      accent: "Best for busy counters",
    },
    {
      title: "Expense tracking made simple",
      description: "Keep every cost visible before it disappears into the day.",
      image: expensesImage,
      accent: "Real-time expense control",
    },
    {
      title: "Supplier payments made simple",
      description: "Record outgoing payments with enough detail to stay accountable.",
      image: paymentsImage,
      accent: "Supplier-friendly workflows",
    },
  ],
  access: [
    {
      title: "Merchant mobile app",
      body: "For shop owners and cashiers who need to sell, record, and review activity from the counter.",
      cta: "Download App",
    },
    {
      title: "Agent onboarding flow",
      body: "For agents helping businesses get started fast and understand what to do next.",
      cta: "Talk to sales",
    },
    {
      title: "Web workspace",
      body: "For teams that want a larger view of activity, operations, and business reporting.",
      cta: "Open Web App",
    },
  ],
  pricing: [
    {
      tier: "Free",
      price: "UGX 0",
      note: "Best for getting started",
      features: [
        "Sales logging",
        "Expense logging",
        "Basic activity summary",
        "Mobile access",
      ],
      featured: false,
    },
    {
      tier: "Growth",
      price: "Price placeholder",
      note: "For growing shops",
      features: [
        "Everything in Free",
        "Purchases tracking",
        "Credit management",
        "Agent support workflows",
      ],
      featured: true,
    },
    {
      tier: "Scale",
      price: "Price placeholder",
      note: "For larger operations",
      features: [
        "Everything in Growth",
        "Web workspace access",
        "Advanced reporting",
        "Priority support",
      ],
      featured: false,
    },
  ],
  comingSoon: [
    "Inventory intelligence and low-stock prompts",
    "Deeper partner-led payment experiences",
    "Richer business reports for owners and supervisors",
  ],
  footerLinks: {
    product: ["Features", "Pricing", "Download App", "Web App"],
    company: ["About", "Partners", "Contact", "Support"],
  },
};
