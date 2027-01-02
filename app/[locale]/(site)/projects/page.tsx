import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";

import PageHero from "@/components/shared/PageHero";
import ProjectsBrowser from "@/features/projects/components/ProjectsBrowser";
import { Link } from "@/i18n/navigation";
import { localeAlternates } from "@/i18n/metadata";
import { requireLocale } from "@/i18n/Locale";
import type { LocaleRouteProps } from "@/types/Shared";

export async function generateMetadata({
  params,
}: LocaleRouteProps): Promise<Metadata> {
  const locale = requireLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "projects" });

  return {
    title: t("pageTitle"),
    description: t("pageDescription"),
    alternates: localeAlternates(locale, "/projects"),
  };
}

export default async function ProjectsPage({ params }: LocaleRouteProps) {
  const locale = requireLocale((await params).locale);
  setRequestLocale(locale);

  const t = await getTranslations("projects");

  return (
    // Same frame as the home page's sections and as the detail page — see the
    // comment there. It deliberately differs from `/hosting/vps`, which this
    // page was first modelled on and which runs a wider `max-w-7xl`.
    <div className="relative w-full overflow-x-clip px-6 pt-24 pb-16 md:pt-28 md:pb-24">
      <div className="relative z-10 mx-auto max-w-330">
        {/* To the section the visitor most likely came from, not the top of the
            home page. Over the hero's own empty top, so it moves nothing. */}
        <Link
          href="/#projects"
          className="absolute start-0 top-4 z-10 flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 text-sm font-medium text-white transition-colors hover:border-primary hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:top-2"
        >
          <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden />
          {t("backHome")}
        </Link>

        <PageHero
          badge={t("pageBadge")}
          title={t("pageTitle")}
          description={t("pageDescription")}
        />
      </div>

      {/* As wide as the same cards on the home page. The tabs own state, so the
          browsing itself is a client island; the page around it stays a server
          component and keeps its metadata. */}
      <div className="relative z-10 mx-auto max-w-330">
        <ProjectsBrowser />
      </div>
    </div>
  );
}
