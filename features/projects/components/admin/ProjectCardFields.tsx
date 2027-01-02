"use client";

import { useLocale, useTranslations } from "next-intl";
import { useFormContext, useWatch } from "react-hook-form";

import Field from "@/components/kit/Field";
import { FormSection } from "@/components/kit/FormLayout";
import SelectInput from "@/components/kit/SelectInput";
import TextInput from "@/components/kit/TextInput";
import { PRESET_PICTURE } from "../../constants/ProjectCards";
import type { ProjectFormValues } from "../../schemas/Projects";
import type { ProjectCardFieldsProps } from "../../types/Projects";
import { cardImage, cardPicture } from "../../utils/ProjectCards";
import ProjectDeviceCard, { deviceCardProps } from "../ProjectDeviceCard";

/** How the project's card looks on the home page, with the card itself beside
 *  the fields, following them as they change. */
export default function ProjectCardFields({
  pictures,
  cover,
  categories,
}: ProjectCardFieldsProps) {
  const t = useTranslations("admin.projects.form");
  const locale = useLocale();
  const { register, control, formState } = useFormContext<ProjectFormValues>();
  const values = useWatch({ control });
  const { errors } = formState;
  const isArabic = locale === "ar";

  const picture = cardPicture(pictures, values.cardPicture);
  const image = picture?.image ?? cover;
  const galleryPictures = pictures.filter(
    ({ order }) => order !== PRESET_PICTURE,
  );
  const hasOwnPicture = galleryPictures.length < pictures.length;

  const preview = {
    slug: "preview",
    name: (isArabic ? values.nameAr : values.nameEn) || t("cardPreviewName"),
    category:
      categories.find(({ _id }) => _id === values.categoryId)?.name[locale] ??
      "",
    categoryId: values.categoryId ?? "",
    tagline: (isArabic ? values.taglineAr : values.taglineEn) || null,
    description:
      (isArabic ? values.descriptionAr : values.descriptionEn) ?? "",
    image: image ? cardImage(image, values.cardFocus) : "",
    from: values.cardFrom ?? "",
    to: values.cardTo ?? "",
    text: values.cardText ?? "light",
    // Always the small card: it is the one that fits beside the fields.
    size: "third" as const,
    keepSize: true,
  };
  const { className, style } = deviceCardProps(preview);

  return (
    <FormSection title={t("sectionCard")} description={t("sectionCardHint")}>
      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            htmlFor="taglineAr"
            label={t("taglineAr")}
            hint={t("taglineHint")}
            error={errors.taglineAr?.message}
          >
            <TextInput id="taglineAr" dir="rtl" {...register("taglineAr")} />
          </Field>
          <Field
            htmlFor="taglineEn"
            label={t("taglineEn")}
            error={errors.taglineEn?.message}
          >
            <TextInput id="taglineEn" dir="ltr" {...register("taglineEn")} />
          </Field>

          <Field
            htmlFor="cardFrom"
            label={t("cardFrom")}
            error={errors.cardFrom?.message}
          >
            <TextInput
              id="cardFrom"
              type="color"
              className="cursor-pointer p-1"
              {...register("cardFrom")}
            />
          </Field>
          <Field
            htmlFor="cardTo"
            label={t("cardTo")}
            error={errors.cardTo?.message}
          >
            <TextInput
              id="cardTo"
              type="color"
              className="cursor-pointer p-1"
              {...register("cardTo")}
            />
          </Field>

          <Field htmlFor="cardText" label={t("cardText")}>
            <SelectInput id="cardText" {...register("cardText")}>
              <option value="light">{t("cardTextLight")}</option>
              <option value="dark">{t("cardTextDark")}</option>
            </SelectInput>
          </Field>
          <Field htmlFor="cardSize" label={t("cardSize")}>
            <SelectInput id="cardSize" {...register("cardSize")}>
              <option value="wide">{t("cardSizeWide")}</option>
              <option value="wideReverse">{t("cardSizeWideReverse")}</option>
              <option value="half">{t("cardSizeHalf")}</option>
              <option value="third">{t("cardSizeThird")}</option>
            </SelectInput>
          </Field>
          <Field
            htmlFor="cardPicture"
            label={t("cardPicture")}
            hint={t("cardPictureHint")}
          >
            <SelectInput
              id="cardPicture"
              {...register("cardPicture", { valueAsNumber: true })}
              value={picture?.order ?? 1}
            >
              {!picture && <option value={1}>{t("cardPictureCover")}</option>}
              {hasOwnPicture && (
                <option value={PRESET_PICTURE}>{t("cardPictureOwn")}</option>
              )}
              {galleryPictures.map(({ order }, index) => (
                <option key={order} value={order}>
                  {t("cardPictureOption", { number: index + 1 })}
                </option>
              ))}
            </SelectInput>
          </Field>
          <Field htmlFor="cardFocus" label={t("cardFocus")}>
            <SelectInput id="cardFocus" {...register("cardFocus")}>
              <option value="top">{t("cardFocusTop")}</option>
              <option value="center">{t("cardFocusCenter")}</option>
            </SelectInput>
          </Field>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-ink-muted">
            {t("cardPreview")}
          </span>
          <div className={className} style={style}>
            <ProjectDeviceCard project={preview} />
          </div>
        </div>
      </div>
    </FormSection>
  );
}
