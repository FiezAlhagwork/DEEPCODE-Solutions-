import type { ComponentProps, ReactNode, Ref } from "react";
import * as LucideIcons from "lucide-react";
import type { Messages } from "next-intl";
import type { Link } from "@/i18n/navigation";
import type { EntranceState } from "@/types/Shared";

/** `key` resolves against the `features.items` message namespace. */
export type FeatureItem = {
  key: keyof Messages["features"]["items"];
  /** Path data of a stroked icon in a 24 x 24 viewBox. */
  icon: string;
};

/** `key` resolves against the `services.items` message namespace. */
export type ServiceKey = keyof Messages["services"]["items"];

export type ServiceItem = {
  key: ServiceKey;
  /** The snippet on the card's "still being written" side. */
  code: string;
};

export type ServiceArtProps = {
  service: ServiceKey;
};

export type ServicesBeltProps = {
  beltRef: Ref<HTMLDivElement>;
  entrance: EntranceState;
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
