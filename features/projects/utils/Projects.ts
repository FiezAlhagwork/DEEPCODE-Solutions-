import type { ProjectFormValues } from "../schemas/Projects";
import type { Project } from "../types/Projects";
import {
  cardPicture,
  cardPictures,
  cardPosition,
  cardSettings,
} from "./ProjectCards";

/**
 * Dashboard helpers. These used to run inline inside `app/[locale]/admin/page.tsx`,
 * which contradicts the rule that `app/` holds routes only, with no business
 * logic of their own.
 */

export const countPublished = (projects: Project[]) =>
  projects.filter((project) => project.status === "published").length;

/** The first `limit` projects in display order, for the dashboard's recent list. */
export const recentProjects = (projects: Project[], limit = 5) =>
  [...projects].sort((a, b) => a.order - b.order).slice(0, limit);

/** What the form starts from: the saved project, or an empty new one. */
export const projectFormValues = (project?: Project): ProjectFormValues => {
  const { from, to, text, size, picture, focus, tagline } = cardSettings(
    project ?? { slug: "" },
  );
  return {
    nameAr: project?.name.ar ?? "",
    nameEn: project?.name.en ?? "",
    descriptionAr: project?.description.ar ?? "",
    descriptionEn: project?.description.en ?? "",
    slug: project?.slug ?? "",
    coverImage: undefined,
    categoryId: project?.category._id ?? "",
    status: project?.status ?? "draft",
    order: project ? formOrder(project) : 0,
    links: project?.links ?? [],
    cardFrom: from,
    cardTo: to,
    cardText: text,
    cardSize: size,
    cardPicture:
      cardPicture(
        cardPictures(project?.slug ?? "", project?.gallery ?? []),
        picture,
      )?.order ?? 1,
    cardFocus: focus ?? "top",
    taglineAr: tagline.ar,
    taglineEn: tagline.en,
  };
};

/** Where the home page shows it now, since saving the form is what hands the
 *  position over to `order`. */
const formOrder = (project: Project) => {
  const position = cardPosition(project);
  return position === Number.MAX_SAFE_INTEGER ? project.order : position;
};

/**
 * Builds the `multipart/form-data` body `POST`/`PATCH /api/projects` expect,
 * from the form's flat `nameAr`/`nameEn`-split values plus the gallery files
 * tracked separately as component state (see `ProjectForm`'s `onSubmit`
 * comment, which this replaces). Bilingual fields go over as a single
 * JSON-stringified form field, not `name[ar]`/`name[en]` bracket notation —
 * that's what the backend's `normalizeProjectMultipart` middleware expects.
 *
 * `values` is a `Partial<ProjectFormValues>` so the same builder serves both
 * create (all fields present) and update (only the changed ones) — `PATCH`
 * treats an omitted `coverImage` as "keep the existing image" and omitted
 * `gallery` files as "don't add any", never as "clear the field".
 */
export const buildProjectFormData = (
  values: Partial<ProjectFormValues>,
  galleryFiles: File[],
) => {
  const formData = new FormData();

  if (values.nameAr !== undefined || values.nameEn !== undefined) {
    formData.append(
      "name",
      JSON.stringify({ ar: values.nameAr ?? "", en: values.nameEn ?? "" }),
    );
  }
  if (values.descriptionAr !== undefined || values.descriptionEn !== undefined) {
    formData.append(
      "description",
      JSON.stringify({
        ar: values.descriptionAr ?? "",
        en: values.descriptionEn ?? "",
      }),
    );
  }
  if (values.slug !== undefined) formData.append("slug", values.slug);
  if (values.categoryId !== undefined) formData.append("category", values.categoryId);
  if (values.status !== undefined) formData.append("status", values.status);
  if (values.order !== undefined) formData.append("order", String(values.order));
  if (values.links !== undefined) formData.append("links", JSON.stringify(values.links));

  if (values.cardSize !== undefined) {
    formData.append(
      "card",
      JSON.stringify({
        from: values.cardFrom,
        to: values.cardTo,
        text: values.cardText,
        size: values.cardSize,
        picture: values.cardPicture,
        focus: values.cardFocus,
        tagline: { ar: values.taglineAr ?? "", en: values.taglineEn ?? "" },
      }),
    );
  }

  if (values.coverImage instanceof File) {
    formData.append("coverImage", values.coverImage);
  }
  for (const file of galleryFiles) formData.append("gallery", file);

  return formData;
};
