import {
  Globe,
  MonitorSmartphone,
  Smartphone,
  Palette,
  Figma,
  Server,
} from "lucide-react";
import type { FeatureItem, PricingPlan, ServiceItem } from "../types/Home";

// Only structure lives here — every string comes from messages/<locale>.json,
// keyed by `key` under the matching namespace.

export const pricingPlans: PricingPlan[] = [
  { key: "startup", price: 199, currency: "USD" },
  { key: "professional", price: 399, currency: "USD", featured: true },
  { key: "complete", price: 379, currency: "USD" },
];

export const featureItems: FeatureItem[] = [
  {
    key: "impact",
    icon: "M3 17l6-6 4 4 8-9M15 6h6v6",
  },
  {
    key: "quality",
    icon: "M12 3l9 5-9 5-9-5zM3 12.500l9 5 9-5M3 17l9 5 9-5",
  },
  {
    key: "innovation",
    icon: "M9 18h6M10 21.500h4M12 2.500a6.500 6.500 0 0 0-4 11.600c.7.600 1 1.200 1 1.900h6c0-.7.300-1.300 1-1.900a6.500 6.500 0 0 0-4-11.600z",
  },
];

export const serviceItems: ServiceItem[] = [
  { key: "web", icon: Globe },
  { key: "webApps", icon: MonitorSmartphone },
  { key: "mobile", icon: Smartphone },
  { key: "graphic", icon: Palette },
  { key: "uiux", icon: Figma },
  { key: "hosting", icon: Server },
];
