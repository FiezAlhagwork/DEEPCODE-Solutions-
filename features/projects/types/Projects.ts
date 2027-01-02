import type { Category } from "@/features/categories/types/Categories";
import type { ListQueryParams, LocalizedText } from "@/types/Shared";

export type ProjectStatus = "draft" | "published";

/**
 * `_id` identifies the item for `DELETE /api/projects/:id/gallery/:imageId`,
 * and `publicId` is what Cloudinary cleanup needs; the form itself only ever
 * sends `image`/`order` when writing.
 *
 * `_id` is optional on purpose even though the API does send it for every
 * record it creates: a gallery item without one has been seen in this
 * database, and typing it as required let that case through as a `key` of
 * `undefined` (a React warning) and, far worse, a delete request to
 * `.../gallery/undefined`. Optional forces both to be handled.
 */
export type ProjectGalleryImage = {
  _id?: string;
  image: string;
  publicId?: string;
  order: number;
};

export type ProjectLink = {
  type: string;
  url: string;
};

/** Across the grid (text first, or the laptop first), half of it, a third. */
export type CardSize = "wide" | "wideReverse" | "half" | "third";

/** Which part of the picture the laptop's screen shows. */
export type CardFocus = "top" | "center";

export type CardColors = {
  /** The background runs from one to the other. Six-digit hex. */
  from: string;
  to: string;
  text: "light" | "dark";
};

/** How a project's card looks on the home page. */
export type ProjectCardSettings = CardColors & {
  size: CardSize;
  /** The `order` of the gallery image on the laptop. The first if left out, or
   *  if that image is gone. */
  picture?: number;
  focus?: CardFocus;
  /** Empty means the start of the description is shown instead. */
  tagline: LocalizedText;
};

export type CardPreset = ProjectCardSettings & {
  order: number;
  /** A file in public/ for the laptop, instead of the project's own images. */
  image?: string;
};

/** `status` is honored by the API only for a caller who can already see drafts. */
export type ProjectsQueryParams = ListQueryParams & {
  category?: string;
  status?: ProjectStatus;
};

/**
 * The backend's `Project`, and the only project shape in the codebase — the
 * public site and the admin panel render the same records now. It used to be
 * `AdminProject`, sitting next to a separate hand-written `Project` mock with
 * `year`/`tags`/`color` fields the API has no equivalent for; that mock is
 * gone, so the plain name is free and the public components no longer import
 * a type called "Admin…".
 */
export type Project = {
  _id: string;
  name: LocalizedText;
  description: LocalizedText;
  slug: string;
  coverImage: string;
  /**
   * The cover's Cloudinary id. Filled in by the server, and never sent — the
   * backend ignores it on a write, and removes the old image itself when the
   * cover is replaced or the project deleted.
   */
  coverImagePublicId?: string;
  gallery: ProjectGalleryImage[];
  links: ProjectLink[];
  /**
   * The API returns the category already populated on reads, so the table can
   * render its name directly instead of joining against a separate list. Writes
   * send only the id back, in a `category` form field.
   */
  category: Category;
  status: ProjectStatus;
  order: number;
  /** Missing until the project is saved from the admin panel with its card. */
  card?: ProjectCardSettings;
};

// --- Public site component props -------------------------------------------

/** A project's card as the home page draws it, in the page's language. */
export type HomeProject = CardColors & {
  slug: string;
  name: string;
  category: string;
  categoryId: string;
  /** The card's short line; `null` falls back to the start of `description`. */
  tagline: string | null;
  description: string;
  image: string;
  size: CardSize;
  /** Its size was chosen in the admin panel, or it is new: see `fillRows()`. */
  keepSize: boolean;
};

export type ProjectDeviceCardProps = {
  project: HomeProject;
};

export type ProjectDeviceGridProps = {
  projects: HomeProject[];
  isEnd: boolean;
  /** How much of a card has to be on screen for its laptop to open. */
  lidThreshold?: number;
};

export type ProjectLaptopProps = {
  image: string;
  alt: string;
  isMain?: boolean;
};

export type ProjectGalleryProps = {
  images: ProjectGalleryImage[];
  /** Used to build each image's `alt`, since the gallery stores no caption. */
  projectName: string;
};

export type ProjectLinksProps = {
  links: ProjectLink[];
};

export type RelatedProjectsProps = {
  projects: Project[];
};

// --- Admin component props -------------------------------------------------

/**
 * The filters `ProjectsTable` keeps, where `""` is the UI's "no filter".
 * Named rather than inlined so `useListControls` can derive the query params
 * from it — `Exclude<…, "">` turns `status` back into a plain `ProjectStatus`.
 */
export type ProjectTableFilters = {
  status: "" | ProjectStatus;
  category: string;
};

export type ProjectFormProps = {
  /** When set, the form loads that record and PATCHes it; omit for create. */
  projectId?: string;
};

/** An image the laptop can show: one of the gallery, by its `order`, or the
 *  preset's own `image`, as `PRESET_PICTURE`. */
export type CardPicture = { order: number; image: string };

export type ProjectCardFieldsProps = {
  /** The gallery as it will be once saved: its images, then the picked files. */
  pictures: CardPicture[];
  /** Shown when the gallery is empty. */
  cover?: string;
  categories: Category[];
};

/** A gallery image picked in the form, plus the object URL previewing it. */
export type GalleryItem = {
  id: string;
  file: File;
  url: string;
};
