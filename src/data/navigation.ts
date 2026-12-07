export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Innovation", href: "/innovation" },
  { label: "Projects", href: "/projects" },
  { label: "Internships", href: "/internships" },
  { label: "Careers", href: "/careers" },
];

export const SECONDARY_NAV_ITEMS: NavItem[] = [
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const LEGAL_NAV_ITEMS: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Cookie Policy", href: "/cookie-policy" },
];
