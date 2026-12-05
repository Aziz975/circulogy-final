import { useEffect, useState } from "react";
import { settingsApi } from "./api";

// Built-in content. Shown until an admin saves their own version in the dashboard,
// and used as the fallback if the API cannot be reached.
export const DEFAULT_FOOTER = {
  tagline: "Recovering the critical minerals and rare earths India’s clean energy future runs on.",
  address: "307, Tower B, ATS Bouquet, Sector 132, Noida, 201304",
  mapUrl: "https://maps.google.com/?q=307+Tower+B+ATS+Bouquet+Sector+132+Noida+201304",
  email: "info@circulogy.com",
  phone: "+91 8650907362",
  copyright: "© 2026 Circulogy. All rights reserved.",
  slogan: "CIRCULAR TODAY. BRIGHTER TOMORROW.",
  social: [
    { type: "linkedin", url: "https://www.linkedin.com/company/circulogy/posts/?feedView=all" },
    { type: "x", url: "#" },
    { type: "youtube", url: "#" },
    { type: "instagram", url: "https://www.instagram.com/circulogy/" },
  ],
  columns: [
    {
      title: "QUICK LINKS",
      links: [
        { label: "Home", url: "/" },
        // { label: "Services", url: "/services" },
        { label: "Technology", url: "/technology" },
        { label: "Blog", url: "/blog" },
        { label: "Pledge", url: "/pledge" },
        { label: "Career", url: "/career" },
        { label: "Services", url: "/services" },
      ],
    },
    {
      title: "COMPANY",
      links: [
        { label: "About Us", url: "/about" },
        { label: "Our Impact", url: "/impact" },
        { label: "Investor Relations", url: "/investor-relations" },
        { label: "News & Press", url: "/news-press" },
        { label: "Events", url: "/events" },
        { label: "Partnerships", url: "/partnerships" },
      ],
    },
    {
      title: "POLICIES",
      links: [
        { label: "Privacy Policy", url: "/policies/privacy" },
        { label: "Terms & Conditions", url: "/policies/terms" },
        { label: "Cookies", url: "/policies/cookies" },
        { label: "Disclaimer", url: "/policies/disclaimer" },
        { label: "Accessibility", url: "/policies/accessibility" },
      ],
    },
  ],
};

export const SOCIAL_TYPES = [
  { type: "linkedin", label: "LinkedIn" },
  { type: "x", label: "X" },
  { type: "youtube", label: "YouTube" },
  { type: "instagram", label: "Instagram" },
  { type: "facebook", label: "Facebook" },
];

// One request per page load, shared by every component that needs settings.
let cached = null;
export const loadSettings = (force = false) => {
  if (!cached || force) {
    cached = settingsApi
      .getPublic()
      .then((res) => res.data || {})
      .catch(() => {
        cached = null; // try again on the next page that asks
        return {};
      });
  }
  return cached;
};

export function useFooterSettings() {
  const [footer, setFooter] = useState(DEFAULT_FOOTER);

  useEffect(() => {
    let active = true;
    loadSettings().then((data) => {
      if (active && data.footer) setFooter({ ...DEFAULT_FOOTER, ...data.footer });
    });
    return () => {
      active = false;
    };
  }, []);

  return footer;
}

export const isInternalLink = (url) => typeof url === "string" && url.startsWith("/") && !url.startsWith("//");

// "+91 86509 07362" -> "tel:+918650907362"
export const telHref = (phone) => `tel:${String(phone || "").replace(/[^\d+]/g, "")}`;
