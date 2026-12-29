import type { ComponentProps, ReactNode, Ref } from "react";
import type { LucideIcon } from "lucide-react";
import * as LucideIcons from "lucide-react";
import type { Messages } from "next-intl";
import type { Link } from "@/i18n/navigation";

/** `key` resolves against the `features.items` message namespace. */
export type FeatureItem = {
  key: keyof Messages["features"]["items"];
  /** Path data of a stroked icon in a 24 x 24 viewBox. */
  icon: string;
};

/** `key` resolves against the `services.items` message namespace. */
export type ServiceItem = {
  key: keyof Messages["services"]["items"];
  icon: LucideIcon;
};

export type ServiceCardProps = {
  service: ServiceItem;
};

export type ServiceListProps = {
  services: ServiceItem[];
};

/** `key` resolves against the `pricing.plans` message namespace. */
export type PricingPlan = {
  key: keyof Messages["pricing"]["plans"];
  price: number;
  currency: string;
  featured?: boolean;
};

export type PricingCardProps = {
  plan: PricingPlan;
};

export type PricingListProps = {
  PricingPlans: PricingPlan[];
};

export type ContactInfoItemProps = {
  iconName: keyof typeof LucideIcons;
  title: string;
  detail: string;
};

export type FieldProps = {
  label: string;
  iconName: keyof typeof LucideIcons;
  htmlFor?: string;
  children: ReactNode;
  className?: string;
  /** Shown under the control in place of `hint`, at `<htmlFor>-error`. */
  error?: string;
  hint?: string;
};

export type InputProps = ComponentProps<"input">;

export type TextareaProps = ComponentProps<"textarea">;

export type HeroButtonProps = {
  href: ComponentProps<typeof Link>["href"];
  variant: "primary" | "secondary";
  children: ReactNode;
};

export type AboutChipProps = {
  label: string;
  chipRef: Ref<HTMLDivElement>;
  bodyRef: Ref<SVGRectElement>;
};
