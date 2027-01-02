import type { ComponentProps, ReactNode } from "react";

import type { Locale } from "@/i18n/routing";
import type { AdminRole, AdminUserStatus } from "@/features/users/types/Users";

/**
 * Every auth view needs the current locale to build its own redirect targets.
 *
 * `returnTo` is where to go once signed in — a locale-less internal path that
 * has already been through `safeReturnTo()`. Absent, the views keep their old
 * behaviour and head for `/admin`, where the gate sends a non-admin home.
 */
export type AuthViewProps = { locale: Locale; returnTo?: string };

export type AuthHeadingProps = { title: string; subtitle: string };

export type AuthFieldProps = {
  /** The control's `id`; the error's is `{id}-error`. */
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
};

export type AuthTextFieldProps = Omit<AuthFieldProps, "children"> &
  Omit<ComponentProps<"input">, "id" | "children" | "className">;

export type AuthButtonProps = {
  loading?: boolean;
  type?: "submit" | "button";
  onClick?: () => void;
  children: ReactNode;
};

/** A 6-box segmented one-time-code input, controlled like a text field. */
export type CodeInputProps = {
  id: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  invalid?: boolean;
};

export type GoogleButtonProps = {
  onContinue: () => void;
  disabled?: boolean;
};

/**
 * `GET /api/auth/me`'s response — the caller's own profile plus role. A
 * discriminated union on `synced`: right after an invited account finishes
 * Clerk sign-up, the local `User` document hasn't been created yet by the
 * async webhook, so the backend reports `synced: false` (still `200`, never
 * an error) instead of a partial/undefined profile.
 */
export type MyProfile =
  | {
      synced: true;
      userId: string;
      _id: string;
      email: string;
      firstName?: string;
      lastName?: string;
      imageUrl?: string;
      role: AdminRole;
      status: AdminUserStatus;
    }
  | {
      synced: false;
      userId: string;
      role: null;
    };

/** `returnTo` has already been through `safeReturnTo()` on the server page. */
export type PreparingAccountViewProps = { returnTo?: string };

export type UseMyProfileOptions = {
  /** Off while there is nothing to ask about (the order modal is closed). */
  enabled?: boolean;
};
