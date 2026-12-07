import type { CompanyPillar, IndustryItem, WorkflowStage } from "@/types/domain";

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    number: "01",
    title: "DISCOVER",
    subtitle: "Context, constraints & opportunity",
    description:
      "We examine operational realities, user workflows, regulatory boundaries, and technical dependencies before proposing architecture.",
    deliverables: [
      "Stakeholder & workflow mapping",
      "Technical feasibility & risk assessment",
      "Clear scope & success criteria",
    ],
  },
  {
    number: "02",
    title: "DESIGN",
    subtitle: "Systems, experience & security by design",
    description:
      "We shape intuitive interfaces, coherent brand experiences, relational data models, and threat-aware infrastructure blueprints.",
    deliverables: [
      "UI/UX prototypes & design systems",
      "Database & API architecture specs",
      "Security & access control model",
    ],
  },
  {
    number: "03",
    title: "ENGINEER",
    subtitle: "Disciplined full-stack execution",
    description:
      "Our engineering teams build modular, tested software, AI pipelines, and connected systems in transparent, verifiable iterations.",
    deliverables: [
      "Production-grade TypeScript & backend code",
      "Automated testing & code review",
      "Iterative milestone demonstrations",
    ],
  },
  {
    number: "04",
    title: "DEPLOY",
    subtitle: "Hardened launch & observability",
    description:
      "We roll out across hardened cloud or on-premise environments with zero-surprise CI/CD, telemetry, and backup safeguards.",
    deliverables: [
      "Environment & secret isolation",
      "Performance, SEO & accessibility checks",
      "Runbooks & operational handover",
    ],
  },
  {
    number: "05",
    title: "SUPPORT & EVOLVE",
    subtitle: "Long-term partnership & continuity",
    description:
      "Technology is living infrastructure. We monitor, secure, train teams, and iterate as your organization scales.",
    deliverables: [
      "Proactive maintenance & security patching",
      "Team training & documentation",
      "Roadmap expansion & optimization",
    ],
  },
];

export const WHY_OPEN_FIELD_PILLARS: CompanyPillar[] = [
  {
    title: "Engineering Excellence",
    summary:
      "Clean architecture, strict type safety, automated verification, and maintainable codebases engineered to endure beyond launch day.",
    accent: "blue",
  },
  {
    title: "Purposeful Innovation",
    summary:
      "We adopt AI, automation, and emerging technologies where they create verifiable operational leverage—never as hollow spectacle.",
    accent: "green",
  },
  {
    title: "Practical Problem Solving",
    summary:
      "Headquartered in Rwanda with an international outlook, we design systems grounded in real-world infrastructure, user workflows, and market needs.",
    accent: "gold",
  },
  {
    title: "Security & Data Integrity",
    summary:
      "Row-level access controls, server-side validation, encrypted transport, and disciplined secret hygiene built into every layer.",
    accent: "navy",
  },
  {
    title: "Scalable Foundations",
    summary:
      "Modular system boundaries that support today's launch cleanly while accommodating future integrations, users, and regions.",
    accent: "blue",
  },
  {
    title: "Long-Term Partnerships",
    summary:
      "We collaborate transparently from discovery through continuous evolution, equipping internal teams with clarity and documentation.",
    accent: "green",
  },
  {
    title: "Continuous Improvement",
    summary:
      "Structured feedback loops, observability, and ongoing R&D keep platforms resilient as technology and business goals advance.",
    accent: "gold",
  },
];

export const INDUSTRIES_SERVED: IndustryItem[] = [
  {
    slug: "government-public-institutions",
    title: "Government & Public Institutions",
    summary:
      "Secure citizen service portals, workflow digitization, resilient infrastructure, and auditable public-sector software systems.",
    focusAreas: [
      "Public service digitization",
      "Role-based internal portals",
      "Infrastructure hardening & compliance",
    ],
    relevantDivisions: [
      "digital-solutions",
      "software-engineering",
      "it-infrastructure",
    ],
    accent: "navy",
  },
  {
    slug: "business-enterprise",
    title: "Business & Enterprise",
    summary:
      "Custom internal platforms, multi-system integrations, AI workflow automation, and managed cloud operations for growing organizations.",
    focusAreas: [
      "Custom ERP & operational tools",
      "Process automation & AI assistants",
      "Enterprise IT consultancy",
    ],
    relevantDivisions: [
      "software-engineering",
      "artificial-intelligence",
      "digital-solutions",
    ],
    accent: "blue",
  },
  {
    slug: "education",
    title: "Education",
    summary:
      "Digital learning platforms, academic administration tools, practical software/AI curricula, and technical mentorship programs.",
    focusAreas: [
      "Academic & student portals",
      "Software & AI training tracks",
      "Institutional IT systems",
    ],
    relevantDivisions: [
      "technology-education",
      "software-engineering",
      "research-innovation",
    ],
    accent: "green",
  },
  {
    slug: "finance-fintech",
    title: "Finance & Fintech",
    summary:
      "High-integrity transaction workflows, payment integrations, predictive risk analytics, and security-first engineering.",
    focusAreas: [
      "Payment gateway & API orchestration",
      "Security assessments & access governance",
      "Financial data intelligence",
    ],
    relevantDivisions: [
      "software-engineering",
      "it-infrastructure",
      "artificial-intelligence",
    ],
    accent: "gold",
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    summary:
      "Privacy-conscious patient and clinic workflows, interoperable data systems, and intelligent triage or operational support.",
    focusAreas: [
      "Clinic & records digitization",
      "Secure data storage & access control",
      "Operational analytics",
    ],
    relevantDivisions: [
      "software-engineering",
      "digital-solutions",
      "it-infrastructure",
    ],
    accent: "blue",
  },
  {
    slug: "agriculture",
    title: "Agriculture",
    summary:
      "Connected sensor telemetry, supply-chain visibility platforms, and predictive intelligence for resilient agricultural operations.",
    focusAreas: [
      "IoT field monitoring & smart systems",
      "Agri-commerce & logistics platforms",
      "Predictive yield & resource insights",
    ],
    relevantDivisions: [
      "research-innovation",
      "artificial-intelligence",
      "digital-solutions",
    ],
    accent: "green",
  },
  {
    slug: "tourism-hospitality",
    title: "Tourism & Hospitality",
    summary:
      "Modern digital booking experiences, multi-currency payment integrations, and responsive guest engagement platforms.",
    focusAreas: [
      "Booking & digital experience platforms",
      "Payment & partner integrations",
      "AI-assisted guest support",
    ],
    relevantDivisions: [
      "digital-solutions",
      "software-engineering",
      "artificial-intelligence",
    ],
    accent: "gold",
  },
  {
    slug: "manufacturing-industry",
    title: "Manufacturing & Industry",
    summary:
      "Industrial automation prototyping, connected device telemetry, resilient plant IT networks, and operational dashboards.",
    focusAreas: [
      "Industrial automation & IoT",
      "Network & infrastructure reliability",
      "Production & inventory software",
    ],
    relevantDivisions: [
      "research-innovation",
      "it-infrastructure",
      "software-engineering",
    ],
    accent: "navy",
  },
  {
    slug: "ngos-international-organizations",
    title: "NGOs & International Organizations",
    summary:
      "Impact reporting platforms, distributed field data collection, digital literacy initiatives, and secure multi-region web systems.",
    focusAreas: [
      "Program & impact data systems",
      "Digital literacy & capacity building",
      "Cross-border web platforms",
    ],
    relevantDivisions: [
      "digital-solutions",
      "technology-education",
      "software-engineering",
    ],
    accent: "blue",
  },
];
