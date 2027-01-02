import type { ReactNode, Ref } from "react";
import type { Messages } from "next-intl";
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

export type FieldProps = {
  label: string;
  htmlFor: string;
  children: ReactNode;
  /** Shown under the control in place of `hint`, at `<htmlFor>-error`. */
  error?: string;
  hint?: string;
};

/** One key of the contact section's keyboard. Without `arabic` it is a wide
 *  dark one (Tab, Shift…), whose `latin` is its name. */
export type KeyboardKey = {
  latin: string;
  arabic?: string;
  color?: string;
  grow?: number;
  desktop?: boolean;
};

export type ContactKeyboardProps = {
  /** A message is on its way: "send" stays down. */
  busy: boolean;
  /** The thank-you message is showing, so there is nothing to send. */
  sent: boolean;
};

export type AboutChipProps = {
  label: string;
  chipRef: Ref<HTMLDivElement>;
  bodyRef: Ref<SVGRectElement>;
};
