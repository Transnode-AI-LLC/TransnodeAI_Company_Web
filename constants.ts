
import { ShieldCheck, BookOpen, Globe, UserCheck, Network, Zap, Layers, Users } from "lucide-react";
import { FeatureItem, ProductDetail, TrustPoint } from "./types";

export const NAV_LINKS = [
  { label: "Focus Areas", href: "#focus" },
  { label: "Products", href: "#products" },
  { label: "Team", href: "#team" },
];

export const HERO_CONTENT = {
  headline: "Technology That Helps People and Businesses Move Forward.",
  subheadline: "We build digital products that help individuals, families, and businesses navigate important challenges and create new opportunities.",
  ctaPrimary: "Sign Up",
  ctaSecondary: "Investor Inquiry",
  ctaCrowdfund: "1 Dollar Crowdfunding Appreciation",
};

export const FEATURES: FeatureItem[] = [
  {
    title: "AI Verification Tech",
    description: "Leveraging computer vision and NLP to validate credentials, skills, and professional milestones with high accuracy.",
    icon: ShieldCheck,
    challenge: "Resume fraud and unverified skills cost companies billions annually and undermine the integrity of academic institutions.",
    solution: "Our multi-modal AI models instantly verify documents and assess practical skills, reducing verification turnaround time by 90%."
  },
  {
    title: "AI Edu",
    description: "Creating adaptive learning environments that personalize content delivery based on real-time student performance metrics.",
    icon: BookOpen,
    challenge: "Traditional one-size-fits-all education models fail to address individual learning gaps and pace differences effectively.",
    solution: "Adaptive AI tutors analyze performance patterns to provide personalized curriculum adjustments and targeted remediation in real-time."
  },
  {
    title: "AI Integrations",
    description: "We leverage cutting-edge AI integrations and multi-modal models to ensure rapid delivery, seamless interoperability, and high-performance solutions.",
    icon: Layers,
    challenge: "Fragmented systems and outdated architectures slow down development cycles and prevent real-time data intelligence.",
    solution: "Integrating state-of-the-art LLMs and vision models through a unified pipeline to accelerate time-to-market and operational speed."
  },
  {
    title: "AI Workflow Optimization",
    description: "Automating complex operational workflows in cross-border commerce and academic administration using autonomous agents.",
    icon: Zap,
    challenge: "Cross-border operations are often bogged down by language barriers, complex compliance documentation, and administrative friction.",
    solution: "Autonomous agents handle translation, scheduling, and compliance workflows, allowing teams to focus on high-value strategy."
  },
];

export const TRUST_POINTS: TrustPoint[] = [
  { text: "U.S.-based company founded by UCSD alumni" },
  { text: "Bridging U.S.–China technical and research ecosystems" },
  { text: "AI-first product philosophy with ethical safeguards" },
  { text: "Commitment to strict data privacy & confidentiality" },
];

export const TARGET_AUDIENCE = [
  { title: "Parents & Families", text: "Families building healthier digital habits and brighter futures together", icon: UserCheck },
  { title: "Job Seekers", text: "Early career professionals improving resume credibility", icon: Zap },
  { title: "HR Professionals", text: "Streamlining recruitment with AI-verified candidate credentials", icon: Users },
  { title: "SMEs", text: "Cross-border businesses expanding into the U.S.", icon: Globe },
];

export const PRODUCTS: ProductDetail[] = [
  {
    name: "Authenly",
    tagline: "Credibility Engine",
    points: [
      "AI credibility scoring",
      "Skill-based verification tasks",
      "ID verification API"
    ]
  },
  {
    name: "Earnie",
    tagline: "iOS App to Solve Parent's Headache of Kid's Screentime Problem",
    points: [
      "Apple Screen Time API for secure monitoring",
      "Incentivized digital detox with real rewards",
      "Parent-child collaborative habit building"
    ],
    betaLink: "https://apps.apple.com/us/app/transeed/id6758642616",
    betaLinkText: "Download on Apple Store",
    websiteLink: "https://earnie.transnode.ai",
    websiteLinkText: "Visit Earnie Website",
    milestones: ["40K+ installs", "9K+ monthly active users across Google Play & App Store"]
  },
  {
    name: "Web & Mobile App Development Services & Digital Solutions",
    tagline: "Professional Team",
    isService: true,
    points: [
      "Shopify",
      "AI-powered software integrations",
      "Enterprise AI workflow improvement",
      "B2B landing pages for businesses of all sizes"
    ]
  }
];
