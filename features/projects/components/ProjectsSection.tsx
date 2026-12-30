import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from "@tanstack/react-query";
import { getLocale } from "next-intl/server";
import { unstable_cache } from "next/cache";
import type { Locale } from "@/i18n/routing";
import { projectKeys } from "../QueryKeys";
import { getShowcaseProjects } from "../services/Projects";
import ProjectsShowcase from "./ProjectsShowcase";

/** The most a visitor's page waits for the API when nothing is cached yet. */
const SERVER_TIMEOUT_MS = 3000;

/** Kept for five minutes and shared by all visitors: the home page is rendered
 *  per visit, and the API limits how often one address may ask. Once filled,
 *  the old copy is served while a new one is fetched. A failure isn't kept. */
const getCachedProjects = unstable_cache(
  (locale: Locale) => getShowcaseProjects(locale, SERVER_TIMEOUT_MS),
  ["projects-showcase"],
  { revalidate: 300 },
);

/** Reads the projects on the server, so their names, descriptions and links
 *  are in the page's HTML. If the API doesn't answer, the page is sent all the
 *  same and the browser asks for them itself. */
export default async function ProjectsSection() {
  const locale = await getLocale();
  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({
    queryKey: projectKeys.showcase(locale),
    queryFn: () => getCachedProjects(locale),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ProjectsShowcase />
    </HydrationBoundary>
  );
}
