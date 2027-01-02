import type {
  FooterLink,
  FooterSocialLink,
  SiteNavLink,
} from "@/types/Shared";

// The public navbar's links, for both the bar and the phone's menu. Each is a
// section of the home page, by its `id`. No "home": the logo is the home link.
export const siteNavLinks: SiteNavLink[] = [
  { key: "about", section: "about" },
  { key: "services", section: "services" },
  { key: "projects", section: "projects" },
  { key: "servers", section: "server" },
  { key: "team", section: "team" },
  { key: "contact", section: "contact" },
];

// Root-relative so the links resolve from any route, not just the home page.
export const footerNavLinks: FooterLink[] = [
  { key: "about", href: "/#about" },
  { key: "services", href: "/#services" },
  { key: "projects", href: "/#projects" },
  { key: "team", href: "/#team" },
  { key: "contact", href: "/#contact" },
];

// The company's accounts, in the order the footer shows them.
export const footerSocialLinks: FooterSocialLink[] = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1EZNistcNi/",
    iconName: "Facebook",
  },
  { label: "Instagram", href: "https://instagram.com", iconName: "Instagram" },
  { label: "LinkedIn", href: "https://linkedin.com", iconName: "Linkedin" },
  { label: "GitHub", href: "https://github.com", iconName: "Github" },
];
