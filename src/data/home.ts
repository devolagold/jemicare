import type {
  FaqItem,
  FundAllocationItem,
  ImpactStat,
  LeadershipQuote,
  StoryVideo,
  TimelineItem,
  TrustPillar,
} from "@/types";

export const INVOLVE_WAYS: string[] = [
  "Volunteer your time and skills",
  "Partner with us on community initiatives",
  "Support our programmes through donations",
  "Advocate for our mission and share our work",
];

export const LEADERSHIP_QUOTES: LeadershipQuote[] = [
  {
    name: "Alex Okoh",
    role: "Volunteer",
    avatar: "/assets/avatar-2.png",
    quote:
      "Building a better society requires more than good intentions; it requires consistent action, collective responsibility, and a commitment to creating opportunities that make a lasting difference.",
  },
  {
    name: "Oluwasesan Yackon",
    role: "Founder, JemiCare Foundation",
    avatar: "/assets/founder.png",
    quote:
      "True change happens when people are given not just support, but the knowledge and opportunities needed to transform their own lives.",
  },
  {
    name: "Marvellous Ogunleye",
    role: "Project Director",
    avatar: "/assets/avatar-3.png",
    quote:
      "We may not eradicate poverty entirely, but lifting even one person out of hardship can create ripples of change that touch families, communities, and generations beyond our knowing.",
  },
];

export const TRUST_PILLARS: TrustPillar[] = [
  {
    icon: "/assets/ic-commit.svg",
    title: "Our Commitment",
    description:
      "Trust is built through transparency, responsible stewardship, and clear accountability to the communities we serve and the partners who support our work.",
  },
  {
    icon: "/assets/ic-resources.svg",
    title: "Responsible Use of Resources",
    description:
      "All funds are directed toward programmes supporting vulnerable individuals and communities. We maintain clear internal processes to ensure every naira is used effectively.",
  },
  {
    icon: "/assets/ic-monitor.svg",
    title: "Monitoring and Learning",
    description:
      "We continuously evaluate our programmes to understand what works, identify gaps, and strengthen future interventions. Impact without accountability is incomplete.",
  },
];

export const FUND_ALLOCATIONS: FundAllocationItem[] = [
  {
    label: "Livelihood & Widow Grants",
    shortLabel: "Livelihood Grants",
    percentage: 55,
    color: "#edb01a",
  },
  {
    label: "Business Grants & Mentorship",
    shortLabel: "Business & EGMP",
    percentage: 20,
    color: "#111111",
  },
  {
    label: "Education & Tech Access",
    shortLabel: "Education & Tech",
    percentage: 15,
    color: "#595959",
  },
  {
    label: "Community Outreach & M&E",
    shortLabel: "Outreach & M&E",
    percentage: 6,
    color: "#9ca3af",
  },
  {
    label: "Operations & Governance",
    shortLabel: "Operations",
    percentage: 4,
    color: "#d4d4d8",
  },
];

export const IMPACT_STATS: ImpactStat[] = [
  { value: "500+", target: 500, suffix: "+", label: "Support Grants Provided" },
  {
    value: "₦47M+",
    target: 47,
    prefix: "₦",
    suffix: "M+",
    label: "Distributed in Livelihood Support",
  },
  { value: "5", target: 5, label: "Programme Cycles Since 2021" },
  { value: "6", target: 6, label: "Volunteer Team Members" },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    year: "2021",
    description:
      "₦50,000 support provided to 30 widows. The first programme cycle.",
  },
  {
    year: "2022",
    description:
      "₦50,000 support provided to 70 widows. Expanded to new communities.",
  },
  {
    year: "2023",
    description:
      "₦100,000 support provided to 100 widows. Programme funding doubled.",
  },
  {
    year: "2024",
    description:
      "₦100,000 support provided to 150 widows. Partnerships deepened.",
  },
  {
    year: "2025",
    description:
      "Programme evolved to combine financial support with business empowerment:",
    bullets: [
      "147 widows received ₦100,000 each",
      "3 widows received ₦1,000,000 business grants",
      "EmpowerHer Growth Mentorship Programme (EGMP) launched",
    ],
  },
];

export const STORY_VIDEOS: StoryVideo[] = [
  {
    id: 1,
    bg: "#001514",
    label: "Play story 1",
    image: "/assets/story-1.png",
    caption:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt",
  },
  {
    id: 2,
    bg: "#edb01a",
    label: "Play story 2",
    image: "/assets/story-2.png",
    caption:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt",
  },
  {
    id: 3,
    bg: "#edb01a",
    label: "Play story 3",
    image: "/assets/story-3.png",
    caption:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt",
  },
  {
    id: 4,
    bg: "#6809b9",
    label: "Play story 4",
    image: "/assets/story-4.png",
    caption:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is JemiCare Foundation?",
    answer: "A Nigerian NGO dedicated to alleviating poverty through education, technology, and sustainable livelihood initiatives. We provide financial assistance, skills training, business mentorship, and community health outreach to help vulnerable individuals build resilient futures.",
  },
  {
    question: "Who can benefit from your programmes?",
    answer:
      "Widows, vulnerable women, young people, and families experiencing financial hardship across Nigeria. We work with community leaders to identify individuals who genuinely need support and ensure resources reach where they matter most.",
  },
  {
    question: "How can I request help or support?",
    answer: "Email help@jemicarefoundation.com with your name, location, and a brief description of your situation. Our team will respond, walk you through the next steps, and connect you with the right programme.",
  },
  {
    question: "How can I support JemiCare Foundation?",
    answer: "Donate (one-time or recurring). Volunteer your time or skills. Partner with us as an organisation. Or simply share our story. Every form of generosity matters.",
  },
  {
    question: "How are donations used?",
    answer: "All funds go toward our core programmes: financial aid, business grants, skills training, health awareness, educational support, and operations. We treat every contribution with full accountability.",
  },
  {
    question: "Can I volunteer?",
    answer: "Yes. Whether you have professional expertise, event support availability, or simply a willingness to serve, there is a place for you. Email help@jemicarefhd.com to get started.",
  },
  {
    question: "Do you accept corporate partnerships?",
    answer: "Absolutely. We partner with businesses, institutions, and nonprofits to scale our impact and build sustainable programmes. If your organisation believes in expanding opportunity, let us talk.",
  },
];
