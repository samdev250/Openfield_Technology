/**
 * Open Field Technologies — Official Brand Asset Configuration
 *
 * STRICT BRAND PROTECTION:
 * Do NOT set `hasOfficialHorizontalLogo` or `hasOfficialEmblem` to `true`
 * until the founder's approved original files are placed in `public/branding/`.
 */
export const BRAND_CONFIG = {
  companyName: "Open Field Technologies",
  publicBrand: "Open Field",
  tagline: "Technology Without Boundaries.",
  philosophy: "Ideas into innovation. Innovation into impact.",
  domain: "https://www.openfield.rw",
  headquarters: "Kigali, Nyarugenge, Rwanda",
  assets: {
    horizontalLogoPath: "/branding/openfieldlogo-transparent.png",
    emblemPath: "/branding/open-field-emblem.png",
    hasOfficialHorizontalLogo: true,
    hasOfficialEmblem: false,
  },
  colors: {
    navy: "#0B1F44",
    googleBlue: "#1A73E8",
    green: "#00A651",
    gold: "#F4B400",
    lightGray: "#F5F7FA",
    white: "#FFFFFF",
  },
} as const;
