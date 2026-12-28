"use client";

import { useEffect, useRef } from "react";
import { JetBrains_Mono } from "next/font/google";
import { useLocale, useTranslations } from "next-intl";

import type {
  HeroSceneController,
  HeroSceneProps,
} from "@/features/home/types/HeroScene";
import { createHeroScene } from "@/features/home/utils/HeroScene";

// Only the code on the laptop's screen uses it, so it loads with the scene.
const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: "500",
  preload: false,
});

/**
 * Loaded through `next/dynamic` by `HeroStage`: this is the file that pulls in
 * three, and it must stay out of the page's first load.
 */
export default function HeroScene({
  active,
  autoPlay,
  onAdvance,
  onProgress,
}: HeroSceneProps) {
  const t = useTranslations("hero.scene.screens");
  const tScene = useTranslations("hero.scene");
  const locale = useLocale();
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HeroSceneController | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = createHeroScene({
      container,
      labels: {
        appGreeting: t("appGreeting"),
        addToCart: t("addToCart"),
        store: {
          name: t("store.name"),
          headline: t("store.headline"),
          cta: t("store.cta"),
        },
        dashboard: {
          title: t("dashboard.title"),
          menu: [
            t("dashboard.home"),
            t("dashboard.users"),
            t("dashboard.orders"),
            t("dashboard.notifications"),
            t("dashboard.settings"),
          ],
          stats: [
            t("dashboard.newUser"),
            t("dashboard.ordersToday"),
            t("dashboard.messages"),
          ],
        },
        monitoring: {
          title: t("monitoring.title"),
          status: t("monitoring.status"),
          gauges: [
            t("monitoring.cpu"),
            t("monitoring.memory"),
            t("monitoring.storage"),
          ],
        },
      },
      direction: locale === "ar" ? "rtl" : "ltr",
      fonts: {
        sans: getComputedStyle(container).fontFamily,
        mono: jetBrainsMono.style.fontFamily,
      },
      lowPower: window.matchMedia("(max-width: 760px)").matches,
      reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)")
        .matches,
      onAdvance,
      onProgress,
    });
    sceneRef.current = scene;

    return () => {
      sceneRef.current = null;
      scene.dispose();
    };
  }, [t, locale, onAdvance, onProgress]);

  // After the effect above, so a scene that was just (re)built gets them too.
  useEffect(() => {
    sceneRef.current?.setState(active);
    sceneRef.current?.setAutoPlay(autoPlay);
  }, [active, autoPlay, t, locale, onAdvance, onProgress]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={tScene("label")}
      className="size-full"
    />
  );
}
