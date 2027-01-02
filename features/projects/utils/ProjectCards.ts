import type { Locale } from "@/i18n/routing";
import { cloudinaryUrl } from "@/lib/CloudinaryLoader";
import {
  PRESET_PICTURE,
  fallbackCardColors,
  projectCardPresets,
} from "../constants/ProjectCards";
import type {
  CardFocus,
  CardPicture,
  CardSize,
  HomeProject,
  Project,
  ProjectCardSettings,
} from "../types/Projects";

/** Columns each size takes in the six-column grid. */
const SPANS: Record<CardSize, number> = {
  wide: 6,
  wideReverse: 6,
  half: 3,
  third: 2,
};
const COLUMNS = 6;

/** What the laptop can show, in order: the preset's own image if it has one,
 *  then the gallery. */
export const cardPictures = (
  slug: string,
  gallery: CardPicture[],
): CardPicture[] => {
  const image = Object.hasOwn(projectCardPresets, slug)
    ? projectCardPresets[slug].image
    : undefined;
  return image
    ? [{ order: PRESET_PICTURE, image }, ...gallery]
    : gallery;
};

/** The picture on the laptop: the chosen one, else the first. */
export const cardPicture = (
  pictures: CardPicture[],
  picture?: number,
): CardPicture | undefined => {
  const sorted = [...pictures].sort((a, b) => a.order - b.order);
  return sorted.find(({ order }) => order === picture) ?? sorted[0];
};

/** That picture, cut to the laptop's screen. */
export const cardImage = (url: string, focus: CardFocus = "top") =>
  cloudinaryUrl(
    url,
    `w_1200,h_612,c_fill,${focus === "center" ? "g_center" : "g_north"},q_auto,f_auto`,
  );

/** One of the spare colours; the same slug always gets the same one. */
export const fallbackColors = (slug: string) => {
  const sum = Array.from(slug).reduce((n, c) => n + c.charCodeAt(0), 0);
  return fallbackCardColors[sum % fallbackCardColors.length];
};

/** What a card looks like: as saved in the admin panel, else as listed in
 *  constants/ProjectCards.ts, else a small card in a spare colour. */
export const cardSettings = ({
  slug,
  card,
}: Pick<Project, "slug" | "card">): ProjectCardSettings => {
  if (card) return card;
  if (Object.hasOwn(projectCardPresets, slug)) return projectCardPresets[slug];
  return {
    ...fallbackColors(slug),
    size: "third",
    tagline: { ar: "", en: "" },
  };
};

/** Where a project comes. Its own `order` counts once its card was saved in the
 *  admin panel; before that the list decides, and what isn't listed is last. */
export const cardPosition = ({
  slug,
  card,
  order,
}: Pick<Project, "slug" | "card" | "order">): number => {
  if (card) return order;
  return Object.hasOwn(projectCardPresets, slug)
    ? projectCardPresets[slug].order
    : Number.MAX_SAFE_INTEGER;
};

const toHomeProject = (project: Project, locale: Locale): HomeProject => {
  const { slug, name, category, description, gallery, coverImage, card } =
    project;
  const { from, to, text, size, picture, focus, tagline } =
    cardSettings(project);
  return {
    slug,
    name: name[locale],
    category: category.name[locale],
    categoryId: category._id,
    tagline: tagline[locale] || null,
    description: tagline[locale] ? "" : description[locale],
    // The cover shows a laptop itself, so it is only for an empty gallery.
    image: cardImage(
      cardPicture(cardPictures(slug, gallery ?? []), picture)?.image ??
        coverImage,
      focus,
    ),
    from,
    to,
    text,
    size,
    keepSize: Boolean(card) || !Object.hasOwn(projectCardPresets, slug),
  };
};

/** The projects' cards, in their order: cut down to what they show, since the
 *  full records are far bigger and would be sent inside the page's HTML. */
export const toHomeProjects = (projects: Project[], locale: Locale) =>
  [...projects]
    .sort((a, b) => cardPosition(a) - cardPosition(b))
    .map((project) => toHomeProject(project, locale));

/** Widens the cards of a row that isn't full, so a missing project or an uneven
 *  mix of sizes leaves no hole. The very last row may end early: a card whose
 *  size was chosen, or a new one, keeps it there. */
export const fillRows = (projects: HomeProject[], isEnd: boolean) => {
  const rows: HomeProject[][] = [];
  let used = COLUMNS;
  for (const project of projects) {
    const span = SPANS[project.size];
    if (used + span > COLUMNS) {
      rows.push([]);
      used = 0;
    }
    rows[rows.length - 1].push(project);
    used += span;
  }

  return rows.flatMap((row, index) => {
    const isFull =
      row.reduce((sum, { size }) => sum + SPANS[size], 0) === COLUMNS;
    const mayEndEarly =
      isEnd &&
      index === rows.length - 1 &&
      row.some(({ keepSize }) => keepSize);
    if (isFull || mayEndEarly) return row;
    const size: CardSize = row.length === 1 ? "wide" : "half";
    return row.map((project) => ({ ...project, size }));
  });
};
