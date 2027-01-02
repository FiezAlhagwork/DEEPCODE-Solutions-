import { z } from "zod";

import { SLUG_PATTERN } from "@/features/categories/schemas/Categories";

/**
 * Validation for the project form.
 *
 * A factory, not a constant, for two reasons: the error messages come from
 * `useTranslations`, and the cover-image rule depends on `isEdit` — a new
 * project must carry a cover file, while `PATCH` keeps the existing image when
 * the field is omitted.
 */

/**
 * `z.instanceof(File)` would throw where `File` is undefined. The form is a
 * client component but still prerenders on the server, so the guard stays.
 */
export const isFile = (value: unknown): value is File =>
  typeof File !== "undefined" && value instanceof File;

/**
 * Public links are rendered as `<a href>`, so only web addresses pass — a
 * `javascript:` or `data:` URL is valid to `z.string().url()`.
 */
const isWebUrl = (value: string): boolean => {
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
};

type CommonTranslator = (
  key: "required" | "invalidSlug" | "invalidUrl",
) => string;
type FormTranslator = (
  key: "coverRequired" | "taglineTooLong" | "invalidColor",
) => string;

/** About two lines on the smallest card. */
const TAGLINE_MAX = 90;
const HEX_COLOR = /^#[0-9a-f]{6}$/i;

export const createProjectSchema = (
  t: FormTranslator,
  tCommon: CommonTranslator,
  isEdit: boolean,
) =>
  z.object({
    nameAr: z.string().min(1, tCommon("required")),
    nameEn: z.string().min(1, tCommon("required")),
    descriptionAr: z.string().min(1, tCommon("required")),
    descriptionEn: z.string().min(1, tCommon("required")),
    slug: z
      .string()
      .min(1, tCommon("required"))
      .regex(SLUG_PATTERN, tCommon("invalidSlug")),
    coverImage: z
      .custom<File | undefined>((value) => value === undefined || isFile(value))
      .refine((value) => isEdit || isFile(value), t("coverRequired")),
    categoryId: z.string().min(1, tCommon("required")),
    status: z.enum(["draft", "published"]),
    order: z.coerce.number().int().min(0),
    cardFrom: z.string().regex(HEX_COLOR, t("invalidColor")),
    cardTo: z.string().regex(HEX_COLOR, t("invalidColor")),
    cardText: z.enum(["light", "dark"]),
    cardSize: z.enum(["wide", "wideReverse", "half", "third"]),
    cardPicture: z.number().int().min(0),
    cardFocus: z.enum(["top", "center"]),
    taglineAr: z.string().trim().max(TAGLINE_MAX, t("taglineTooLong")),
    taglineEn: z.string().trim().max(TAGLINE_MAX, t("taglineTooLong")),
    links: z.array(
      z.object({
        type: z.string().min(1, tCommon("required")),
        url: z
          .string()
          .trim()
          .min(1, tCommon("required"))
          .refine(isWebUrl, tCommon("invalidUrl")),
      }),
    ),
  });

/**
 * `z.input`, not `z.infer`: `order` is `z.coerce.number()`, so what the form
 * holds and what the schema outputs are different types.
 */
export type ProjectFormValues = z.input<ReturnType<typeof createProjectSchema>>;
