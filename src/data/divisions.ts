import type { BusinessDivision } from "@/types/domain";

export const BUSINESS_DIVISIONS: BusinessDivision[] = [
  {
    id: "div-01",
    number: "01",
    slug: "software-engineering",
    title: "Software Engineering & Development",
    shortTitle: "Software Engineering",
    tagline: "Resilient platforms, APIs, and enterprise systems built to scale.",
    summary:
      "End-to-end engineering of custom software, web and mobile applications, SaaS platforms, financial technology systems, and mission-critical APIs.",
    overview:
      "We architect and build dependable software systems tailored to real operational complexity—combining clean architecture, disciplined quality assurance, UI/UX engineering, and long-term maintainability.",
    accent: "blue",
    accentHex: "#1A73E8",
    capabilities: [
      "Custom software development",
      "Web application development",
      "Mobile application development",
      "Enterprise software",
      "API engineering",
      "Database development",
      "Financial technology systems",
      "SaaS products",
      "UI/UX engineering",
      "Software integrations",
      "Quality assurance",
      "Software maintenance",
    ],
    problemsAddressed: [
      "Fragmented legacy tools that slow down institutional and enterprise workflows",
      "Off-the-shelf software that fails to fit local regulatory, payment, or operational realities",
      "Unreliable APIs and fragile data models that break under real user growth",
      "Poorly tested interfaces that create friction for customers and internal teams",
    ],
    relevantIndustries: [
      "Business and enterprise",
      "Finance and fintech",
      "Government and public institutions",
      "Education",
      "Healthcare",
    ],
    technologiesAndMethods: [
      "TypeScript, React, Next.js, Node.js, Python",
      "PostgreSQL, relational schema design, API gateways",
      "Automated testing, CI/CD pipelines, security code reviews",
      "Human-centered UI/UX prototyping & design systems",
    ],
    engagementProcess: [
      {
        step: "01",
        title: "Architecture & Specification",
        description:
          "Map business rules, data flows, integration points, and security boundaries before writing production code.",
      },
      {
        step: "02",
        title: "Iterative Engineering",
        description:
          "Deliver tested vertical slices across frontend, backend APIs, and database layers with transparent milestones.",
      },
      {
        step: "03",
        title: "Verification & Lifecycle Support",
        description:
          "Execute automated QA, load checks, production hardening, and structured post-launch maintenance.",
      },
    ],
  },
  {
    id: "div-02",
    number: "02",
    slug: "artificial-intelligence",
    title: "Artificial Intelligence & Automation",
    shortTitle: "AI & Automation",
    tagline: "Applied intelligence that turns data and workflows into leverage.",
    summary:
      "Practical AI-powered applications, machine learning models, intelligent agents, predictive analytics, and end-to-end business process automation.",
    overview:
      "We design AI systems grounded in measurable utility, data governance, and reliability—helping organizations automate repetitive workflows, deploy domain-aware assistants, and unlock predictive decision support.",
    accent: "green",
    accentHex: "#00A651",
    capabilities: [
      "AI-powered applications",
      "Machine learning",
      "Intelligent automation",
      "AI assistants",
      "Chatbots",
      "Intelligent agents",
      "Predictive analytics",
      "Data intelligence",
      "Business process automation",
      "AI integration",
      "AI consulting",
    ],
    problemsAddressed: [
      "Manual, high-volume operational bottlenecks across support, triage, and reporting",
      "Underutilized organizational data locked in disconnected spreadsheets and logs",
      "Generic AI pilots that lack accuracy, guardrails, or integration into core software",
      "Uncertainty around where AI delivers real ROI versus unnecessary complexity",
    ],
    relevantIndustries: [
      "Business and enterprise",
      "Finance and fintech",
      "Healthcare",
      "Agriculture",
      "Government and public institutions",
    ],
    technologiesAndMethods: [
      "LLM orchestration, retrieval-augmented generation (RAG), tool-calling agents",
      "Python data pipelines, scikit-learn, predictive modeling",
      "Evaluation harnesses, human-in-the-loop review, privacy-aware deployment",
      "Event-driven workflow automation and API connectors",
    ],
    engagementProcess: [
      {
        step: "01",
        title: "Use-Case & Data Readiness Audit",
        description:
          "Assess workflow bottlenecks, data quality, privacy constraints, and feasibility before model selection.",
      },
      {
        step: "02",
        title: "Controlled Prototype & Evaluation",
        description:
          "Build and benchmark assistants, models, or automation flows against clear accuracy and latency baselines.",
      },
      {
        step: "03",
        title: "Production Integration & Guardrails",
        description:
          "Embed AI securely into live applications with monitoring, fallback paths, and continuous tuning.",
      },
    ],
  },
  {
    id: "div-03",
    number: "03",
    slug: "digital-solutions",
    title: "Digital Solutions & Transformation",
    shortTitle: "Digital Solutions",
    tagline: "Cohesive digital platforms, commerce, and end-to-end modernization.",
    summary:
      "Comprehensive digital platforms, e-commerce architectures, payment integrations, SaaS ecosystems, and strategic business process digitization.",
    overview:
      "We partner with institutions and growing enterprises to replace paper-heavy, siloed operations with unified digital platforms—connecting customers, payments, operations, and analytics.",
    accent: "gold",
    accentHex: "#F4B400",
    capabilities: [
      "Digital platforms",
      "E-commerce",
      "Digital business systems",
      "Payment integrations",
      "Digital transformation",
      "Business process digitization",
      "Enterprise digital solutions",
      "SaaS platforms",
      "Digital strategy",
      "Systems integration",
    ],
    problemsAddressed: [
      "Paper-based or manual service delivery creating delays and audit blind spots",
      "Disconnected commerce, inventory, and payment channels",
      "Low digital adoption caused by complex, unintuitive customer portals",
      "Lack of unified strategic roadmaps when modernizing core operations",
    ],
    relevantIndustries: [
      "Government and public institutions",
      "Business and enterprise",
      "Tourism and hospitality",
      "NGOs and international organizations",
      "Finance and fintech",
    ],
    technologiesAndMethods: [
      "Omnichannel web platforms & customer self-service portals",
      "Regional and international payment gateway integrations",
      "Workflow digitization engines, document management, role-based portals",
      "Enterprise systems integration & telemetry dashboards",
    ],
    engagementProcess: [
      {
        step: "01",
        title: "Operational Mapping",
        description:
          "Document current manual touchpoints, stakeholder journeys, and compliance needs across teams.",
      },
      {
        step: "02",
        title: "Platform Architecture & Rollout",
        description:
          "Design unified digital portals, commerce flows, and payment integrations engineered for high adoption.",
      },
      {
        step: "03",
        title: "Change Enablement & Evolution",
        description:
          "Support onboarding, staff training, and iterative platform expansion as operations grow.",
      },
    ],
  },
  {
    id: "div-04",
    number: "04",
    slug: "it-infrastructure",
    title: "IT Infrastructure & Cybersecurity",
    shortTitle: "Infrastructure & Security",
    tagline: "Hardened networks, resilient cloud foundations, and proactive defense.",
    summary:
      "Enterprise network engineering, cloud architecture, server deployment, cybersecurity assessments, system administration, and managed IT operations.",
    overview:
      "Every digital product depends on rock-solid infrastructure and disciplined security. We design, deploy, audit, and maintain resilient systems that safeguard uptime, data integrity, and institutional trust.",
    accent: "navy",
    accentHex: "#0B1F44",
    capabilities: [
      "Network engineering",
      "Cloud infrastructure",
      "Server deployment",
      "Cybersecurity",
      "IT consultancy",
      "System administration",
      "Infrastructure management",
      "Managed IT services",
      "Security assessments",
      "Infrastructure maintenance",
    ],
    problemsAddressed: [
      "Single points of failure, unmonitored servers, and recurring service downtime",
      "Unpatched environments, weak access controls, and undocumented configurations",
      "Rising cloud costs without structured governance or observability",
      "Absence of disaster recovery, encrypted backups, and incident readiness",
    ],
    relevantIndustries: [
      "Government and public institutions",
      "Finance and fintech",
      "Healthcare",
      "Business and enterprise",
      "Manufacturing and industry",
    ],
    technologiesAndMethods: [
      "Cloud & hybrid server architectures, containerization, Linux administration",
      "Zero-trust access control, TLS/encryption hardening, vulnerability assessments",
      "Structured backup strategies, disaster recovery drills, uptime monitoring",
      "Network segmentation, firewall policy design, and audit logging",
    ],
    engagementProcess: [
      {
        step: "01",
        title: "Infrastructure & Security Baseline",
        description:
          "Inspect topology, access controls, backup posture, and operational risk across servers and networks.",
      },
      {
        step: "02",
        title: "Hardening & Deployment",
        description:
          "Implement resilient cloud/on-prem configurations, automated backups, and strict security boundaries.",
      },
      {
        step: "03",
        title: "Continuous Operations",
        description:
          "Provide ongoing monitoring, patching, incident response readiness, and capacity planning.",
      },
    ],
  },
  {
    id: "div-05",
    number: "05",
    slug: "research-innovation",
    title: "Research, Innovation & Emerging Technologies",
    shortTitle: "Research & Innovation",
    tagline: "From applied R&D and connected hardware to commercial prototypes.",
    summary:
      "Applied research and development across robotics, Internet of Things (IoT), smart systems, industrial automation, rapid prototyping, and product commercialization.",
    overview:
      "Open Field Technologies maintains a dedicated R&D focus to explore emerging hardware-software convergence—translating experimentation in IoT, robotics, and smart automation into practical prototypes and viable products.",
    accent: "blue",
    accentHex: "#1A73E8",
    capabilities: [
      "Research and development",
      "Robotics",
      "Internet of Things",
      "Smart systems",
      "Industrial automation",
      "Connected devices",
      "Prototyping",
      "Emerging technologies",
      "Technology experimentation",
      "Product commercialization",
    ],
    problemsAddressed: [
      "High technical risk when moving novel hardware/software ideas from concept to field test",
      "Lack of integrated telemetry and control across physical environments and industrial workflows",
      "Gap between academic research prototypes and commercially maintainable products",
    ],
    relevantIndustries: [
      "Agriculture",
      "Manufacturing and industry",
      "Education",
      "Healthcare",
      "Government and public institutions",
    ],
    technologiesAndMethods: [
      "Embedded systems, sensor telemetry, MQTT/edge-to-cloud architectures",
      "Rapid hardware-software prototyping and simulation",
      "Smart monitoring systems, automated actuation, edge intelligence",
      "Feasibility validation and commercialization roadmapping",
    ],
    engagementProcess: [
      {
        step: "01",
        title: "Exploratory Feasibility & Scoping",
        description:
          "Define technical hypotheses, physical constraints, power/connectivity realities, and validation criteria.",
      },
      {
        step: "02",
        title: "Iterative Lab & Field Prototyping",
        description:
          "Build functional hardware-software proofs of concept and test under realistic operating conditions.",
      },
      {
        step: "03",
        title: "Productization Pathway",
        description:
          "Refine architecture, manufacturability/maintainability, and cloud integration for commercial rollout.",
      },
    ],
  },
  {
    id: "div-06",
    number: "06",
    slug: "technology-education",
    title: "Technology Education & Professional Development",
    shortTitle: "Technology Education",
    tagline: "Building enduring engineering capability across teams and talent.",
    summary:
      "Structured software development training, AI education, IT upskilling, digital literacy, corporate workshops, internships, and technical mentorship.",
    overview:
      "Technology without capability cannot scale. We equip professionals, institutions, and emerging engineers with practical, project-centered skills in modern software, AI, infrastructure, and digital fluency.",
    accent: "green",
    accentHex: "#00A651",
    capabilities: [
      "Software development training",
      "AI education",
      "IT training",
      "Digital literacy",
      "Corporate technology training",
      "Professional development",
      "Internships",
      "Mentorship",
      "Technology workshops",
    ],
    problemsAddressed: [
      "Skills gaps preventing organizations from adopting and maintaining modern digital tools",
      "Theoretical curricula disconnected from real-world engineering workflows and standards",
      "Onboarding bottlenecks for junior developers and cross-functional technical teams",
    ],
    relevantIndustries: [
      "Education",
      "Business and enterprise",
      "Government and public institutions",
      "NGOs and international organizations",
    ],
    technologiesAndMethods: [
      "Hands-on project-based bootcamps and executive technical briefings",
      "Modern engineering practices: Git, TypeScript, cloud fundamentals, AI literacy",
      "Structured code reviews, mentorship cohorts, and supervised internship tracks",
      "Custom corporate upskilling curricula aligned to internal stacks",
    ],
    engagementProcess: [
      {
        step: "01",
        title: "Capability & Curriculum Assessment",
        description:
          "Evaluate current team skill baselines and align learning outcomes with real organizational goals.",
      },
      {
        step: "02",
        title: "Applied Workshops & Mentorship",
        description:
          "Deliver intensive, hands-on instruction anchored in practical engineering exercises and live feedback.",
      },
      {
        step: "03",
        title: "Competency Verification & Growth",
        description:
          "Measure practical skill application through capstone builds, reviews, and ongoing mentorship.",
      },
    ],
  },
];

export function getDivisionBySlug(slug: string): BusinessDivision | undefined {
  return BUSINESS_DIVISIONS.find((division) => division.slug === slug);
}
