import type { DivisionSlug } from "@/types/domain";

export interface VerifiedImageAsset {
  url: string;
  alt: string;
}

export const HERO_BACKGROUND_VIDEO = {
  mp4Url: "https://assets.mixkit.co/videos/41656/41656-720.mp4",
  secondaryMp4Url: "https://assets.mixkit.co/videos/1730/1730-720.mp4",
  posterUrl:
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80",
} as const;

/**
 * Curated, HTTP-200 verified editorial photography mapped strictly
 * to Open Field Technologies divisions, sections, and corporate contexts.
 */
export const VERIFIED_MEDIA = {
  heroGlobalNetwork: {
    url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80",
    alt: "Connected global data network seen from orbit",
  },
  corporateArchitecture: {
    url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80",
    alt: "Modern glass corporate engineering workspace",
  },
  engineeringCollaboration: {
    url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80",
    alt: "Multidisciplinary software engineering team collaborating",
  },
  productWorkstation: {
    url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80",
    alt: "Modern developer workstation for digital product engineering",
  },
  innovationWave: {
    url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=80",
    alt: "Abstract futuristic 3D surface topology",
  },
  digitalMatrix: {
    url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1400&q=80",
    alt: "High-density digital code and cybersecurity matrix",
  },
  dataCenter: {
    url: "https://images.unsplash.com/photo-1506399558188-acca6f8cbf41?auto=format&fit=crop&w=1400&q=80",
    alt: "Enterprise data center infrastructure corridor",
  },
  partnershipSummit: {
    url: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1400&q=80",
    alt: "Executive strategic partnership meeting",
  },
  techConference: {
    url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1600&q=80",
    alt: "International technology forum and briefing",
  },
} as const satisfies Record<string, VerifiedImageAsset>;


export const PAGE_HERO_VIDEOS = {
  about: { mp4Url: "https://assets.mixkit.co/videos/23158/23158-720.mp4", posterUrl: VERIFIED_MEDIA.corporateArchitecture.url },
  services: { mp4Url: "https://assets.mixkit.co/videos/46635/46635-720.mp4", posterUrl: VERIFIED_MEDIA.engineeringCollaboration.url },
  solutions: { mp4Url: "https://assets.mixkit.co/videos/9757/9757-720.mp4", posterUrl: VERIFIED_MEDIA.productWorkstation.url },
  industries: { mp4Url: "https://assets.mixkit.co/videos/7866/7866-720.mp4", posterUrl: VERIFIED_MEDIA.heroGlobalNetwork.url },
  innovation: { mp4Url: "https://assets.mixkit.co/videos/47051/47051-720.mp4", posterUrl: VERIFIED_MEDIA.innovationWave.url },
  projects: { mp4Url: "https://assets.mixkit.co/videos/23161/23161-720.mp4", posterUrl: VERIFIED_MEDIA.corporateArchitecture.url },
  insights: { mp4Url: "https://assets.mixkit.co/videos/180/180-720.mp4", posterUrl: VERIFIED_MEDIA.digitalMatrix.url },
  internships: { mp4Url: "https://assets.mixkit.co/videos/183/183-720.mp4", posterUrl: VERIFIED_MEDIA.engineeringCollaboration.url },
  careers: { mp4Url: "https://assets.mixkit.co/videos/2423/2423-720.mp4", posterUrl: VERIFIED_MEDIA.partnershipSummit.url },
  contact: { mp4Url: "https://assets.mixkit.co/videos/181/181-720.mp4", posterUrl: VERIFIED_MEDIA.techConference.url },
  admin: { mp4Url: "https://assets.mixkit.co/videos/7877/7877-720.mp4", posterUrl: VERIFIED_MEDIA.dataCenter.url },
  legal: { mp4Url: "https://assets.mixkit.co/videos/7868/7868-720.mp4", posterUrl: VERIFIED_MEDIA.heroGlobalNetwork.url },
} as const;
export const DIVISION_MEDIA: Record<DivisionSlug, VerifiedImageAsset> = {
  "software-engineering": {
    url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    alt: "Software engineering source code on dark workstation display",
  },
  "artificial-intelligence": {
    url: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1200&q=80",
    alt: "Artificial intelligence and computational intelligence visualization",
  },
  "digital-solutions": {
    url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    alt: "Digital solutions and enterprise analytics dashboard",
  },
  "it-infrastructure": {
    url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    alt: "Enterprise server infrastructure and network hardware",
  },
  "research-innovation": {
    url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    alt: "Microchip hardware engineering and emerging technology R&D",
  },
  "technology-education": {
    url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
    alt: "Technology education workshop and professional mentorship",
  },
};

export const INDUSTRY_MEDIA: Record<string, VerifiedImageAsset> = {
  "government-public-institutions": VERIFIED_MEDIA.corporateArchitecture,
  "business-enterprise": VERIFIED_MEDIA.productWorkstation,
  education: DIVISION_MEDIA["technology-education"],
  "finance-fintech": DIVISION_MEDIA["digital-solutions"],
  healthcare: VERIFIED_MEDIA.innovationWave,
  agriculture: DIVISION_MEDIA["research-innovation"],
  "tourism-hospitality": VERIFIED_MEDIA.heroGlobalNetwork,
  "manufacturing-industry": DIVISION_MEDIA["it-infrastructure"],
  "ngos-international-organizations": VERIFIED_MEDIA.partnershipSummit,
};
