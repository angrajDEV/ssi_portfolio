export type ServiceCategory =
  | "Not sure yet"
  | "CCTV Surveillance & Smart Security Solutions"
  | "WiFi Networking & Network Infrastructure"
  | "Software Development & IT Solutions";

export interface ServiceOverviewItem {
  id: string;
  number: string;
  icon: "shield" | "wifi" | "code";
  title: string;
  description: string;
  targetId: string;
}

export interface ServiceDetailItem {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  highlightTitle: string;
  highlightDescription: string;
  serviceOption: ServiceCategory;
}

export interface ApproachStep {
  number: string;
  title: string;
  description: string;
}

export interface WorkHighlight {
  tag: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  service: string;
  location: string;
  quote: string;
  outcome: string;
  metric: string;
  avatarVariant: number;
}

export const NAV_LINKS = [
  { label: "Services", href: "#services", sectionId: "services" },
  { label: "Approach", href: "#approach", sectionId: "approach" },
  { label: "About Us", href: "#about", sectionId: "about" },
  { label: "Contact", href: "#contact", sectionId: "contact" },
] as const;

export interface AboutPillar {
  icon: "layers" | "shield" | "headphones";
  title: string;
  description: string;
}

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    icon: "layers",
    title: "Unified Technology",
    description:
      "Surveillance, enterprise WiFi, and custom software engineered to work together as one dependable system.",
  },
  {
    icon: "shield",
    title: "Security & Reliability",
    description:
      "Every deployment prioritizes resilience, clear visibility, and protection across physical and digital layers.",
  },
  {
    icon: "headphones",
    title: "Responsive Partnership",
    description:
      "Direct engineering communication from planning and installation through ongoing post-delivery support.",
  },
];

export const CONTACT_INFO = {
  email: "contact@ssitechnology.in",
  phone: "6265877989",
  whatsappNumber: "916265877989",
} as const;

export const SERVICE_OVERVIEW_ITEMS: ServiceOverviewItem[] = [
  {
    id: "overview-01",
    number: "01",
    icon: "shield",
    title: "CCTV Surveillance & Smart Security Solutions",
    description:
      "Thoughtful security solutions for greater visibility and peace of mind.",
    targetId: "service-01",
  },
  {
    id: "overview-02",
    number: "02",
    icon: "wifi",
    title: "WiFi Networking & Network Infrastructure",
    description:
      "Connectivity and infrastructure that bring your technology together.",
    targetId: "service-02",
  },
  {
    id: "overview-03",
    number: "03",
    icon: "code",
    title: "Software Development & IT Solutions",
    description:
      "Software and IT solutions designed around the way you work.",
    targetId: "service-03",
  },
];

export const SERVICE_DETAIL_ITEMS: ServiceDetailItem[] = [
  {
    id: "service-01",
    eyebrow: "SERVICE",
    title: "CCTV Surveillance & Smart Security Solutions",
    summary:
      "Explore surveillance and smart security solutions shaped around the needs of your environment.",
    highlightTitle: "AI-Powered Threat Detection",
    highlightDescription:
      "Advanced neural networks that distinguish between human movement and environmental noise, reducing false alarms by 98%.",
    serviceOption: "CCTV Surveillance & Smart Security Solutions",
  },
  {
    id: "service-02",
    eyebrow: "SERVICE",
    title: "WiFi Networking & Network Infrastructure",
    summary:
      "Discuss WiFi and network infrastructure for the people, systems, and spaces you need to connect.",
    highlightTitle: "Multi-Gigabit Mesh Infrastructure",
    highlightDescription:
      "Seamless roaming and high-density connectivity using the latest WiFi 6E and 7 standards for enterprise environments.",
    serviceOption: "WiFi Networking & Network Infrastructure",
  },
  {
    id: "service-03",
    eyebrow: "SERVICE",
    title: "Software Development & IT Solutions",
    summary:
      "Explore software development and IT solutions tailored to your project and business objectives.",
    highlightTitle: "Custom Cloud Architecture",
    highlightDescription:
      "Scalable microservices and API-first development designed to grow alongside your business demands.",
    serviceOption: "Software Development & IT Solutions",
  },
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "We start by understanding your goals, challenges, and environment.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Together, we explore an approach that fits your requirements.",
  },
  {
    number: "03",
    title: "Deliver",
    description:
      "We bring the agreed solution together with care and attention.",
  },
  {
    number: "04",
    title: "Support",
    description:
      "We discuss your needs after delivery and the support that may be appropriate.",
  },
];

export const WORK_HIGHLIGHTS: WorkHighlight[] = [
  {
    tag: "CASE STUDY",
    title: "Global Data Hub Deployment",
    description:
      "SSI transformed our connectivity. The network stability in our server rooms has been flawless since the implementation of their smart infrastructure.",
  },
  {
    tag: "TESTIMONIAL",
    title: "Elena Rodriguez, CTO of Aetheris",
    description:
      "The security solutions provided by SSI are lightyears ahead of the competition. The laser-scanning CCTV integration gives us total peace of mind.",
  },
  {
    tag: "CERTIFICATION",
    title: "ISO 27001 Certified Partner",
    description:
      "SSI maintains the highest standards of information security management, ensuring your data and infrastructure are always protected.",
  },
];

export const SERVICE_OPTIONS: ServiceCategory[] = [
  "Not sure yet",
  "CCTV Surveillance & Smart Security Solutions",
  "WiFi Networking & Network Infrastructure",
  "Software Development & IT Solutions",
];

export const TESTIMONIAL_ITEMS: TestimonialItem[] = [
  {
    id: "testimonial-1",
    name: "Aarav Sharma",
    role: "Operations Director",
    company: "Meridian Logistics Hub",
    service: "CCTV Surveillance & Smart Security Solutions",
    location: "Indore, India",
    quote:
      "SSI redesigned our entire warehouse surveillance grid with AI perimeter detection. False alerts dropped almost overnight and our control room now monitors 48 zones from a single clear interface.",
    outcome:
      "Deployed 48 smart IP cameras with automated night-perimeter analytics and centralized NVR redundancy.",
    metric: "98% fewer false alerts",
    avatarVariant: 1,
  },
  {
    id: "testimonial-2",
    name: "Elena Rodriguez",
    role: "Chief Technology Officer",
    company: "Aetheris Systems",
    service: "WiFi Networking & Network Infrastructure",
    location: "Bengaluru, India",
    quote:
      "The network stability across our engineering floors and server rooms has been flawless since SSI rolled out our multi-gigabit WiFi 6E mesh infrastructure.",
    outcome:
      "Zero-drop roaming across 4 floors with segmented guest, IoT, and production VLAN architecture.",
    metric: "99.99% network uptime",
    avatarVariant: 2,
  },
  {
    id: "testimonial-3",
    name: "Vikram Patel",
    role: "Managing Partner",
    company: "Kestrel Diagnostics",
    service: "Software Development & IT Solutions",
    location: "Pune, India",
    quote:
      "SSI built our internal inventory and branch reporting portal from scratch. Everything integrates cleanly with our lab systems and saved our team hours of manual reconciliation every day.",
    outcome:
      "Delivered a custom TypeScript web portal with real-time branch syncing and automated audit logs.",
    metric: "3.5x faster reporting",
    avatarVariant: 3,
  },
  {
    id: "testimonial-4",
    name: "Priya Nair",
    role: "Head of Facilities",
    company: "Crestview Corporate Park",
    service: "CCTV Surveillance & Smart Security Solutions",
    location: "Hyderabad, India",
    quote:
      "From site survey to cabling and live handover, the SSI team handled every detail cleanly without disrupting our tenants. Their post-deployment support is equally dependable.",
    outcome:
      "Integrated entry-gate ANPR cameras, lobby access logs, and 30-day encrypted cloud archival.",
    metric: "120+ access points secured",
    avatarVariant: 4,
  },
  {
    id: "testimonial-5",
    name: "Rohan Mehta",
    role: "IT Infrastructure Lead",
    company: "Northstar FinTech",
    service: "WiFi Networking & Network Infrastructure",
    location: "Mumbai, India",
    quote:
      "High-density video calls used to choke our conference rooms. SSI re-architected our switching backbone and ceiling AP placement—now even full-floor townhalls stay rock solid.",
    outcome:
      "Upgraded core fiber switching, PoE++ distribution, and automated failover dual-WAN routing.",
    metric: "10 Gbps core backbone",
    avatarVariant: 5,
  },
  {
    id: "testimonial-6",
    name: "Ananya Verma",
    role: "Founder",
    company: "Verdant Retail Group",
    service: "Software Development & IT Solutions",
    location: "Jaipur, India",
    quote:
      "Having one partner handle both our store network hardware and custom POS monitoring dashboard removed all the finger-pointing we used to deal with.",
    outcome:
      "Connected 18 retail branches into a unified uptime dashboard with instant WhatsApp and email alerts.",
    metric: "18 branches unified",
    avatarVariant: 6,
  },
];
