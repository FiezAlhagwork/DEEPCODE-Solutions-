"use client";

import { useCallback, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";

import { heroSceneStates } from "@/features/home/constants/HeroScene";
import { useReducedMotion } from "@/hooks/UseReducedMotion";
import { useWebGLSupport } from "@/hooks/UseWebGLSupport";
import { cn } from "@/lib/Utils";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

/** The hero's 3D scene and the word naming what it shows. */
export default function HeroStage() {
  const t = useTranslations("hero.scene");
  const locale = useLocale();
  const hasWebGL = useWebGLSupport();
  const reducedMotion = useReducedMotion();
  const barRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);

  const advance = useCallback(
    () => setActive((index) => (index + 1) % heroSceneStates.length),
    [],
  );

  // Written straight to the element: it changes on every frame of the scene.
  const showProgress = useCallback((progress: number) => {
    if (barRef.current) {
      barRef.current.style.transform = `scaleX(${progress})`;
    }
  }, []);

  const name = t(`tabs.${heroSceneStates[active].key}`);
  // The key remounts the word, which is what replays its entrance.
  const word = (
    <span
      key={active}
      className="block animate-in text-[30px] leading-tight font-black text-white duration-500 ease-out fade-in slide-in-from-bottom-4 motion-reduce:animate-none md:text-[44px] min-[62.5rem]:text-[clamp(34px,3.2vw,56px)] ltr:font-bold"
    >
      {name}
    </span>
  );

  return (
    // No box of its own: it only marks where the scene follows the mouse.
    <div data-hero-stage className="contents">
      {/* Beside the text, the edge facing it fades out as well. */}
      <div className="absolute inset-e-0 top-0 h-[56svh] min-h-95 w-full touch-pan-y mask-[linear-gradient(#000_82%,transparent)] md:h-[70svh] md:min-h-110 min-[62.5rem]:h-full min-[62.5rem]:w-[62%] min-[62.5rem]:mask-intersect min-[62.5rem]:rtl:mask-[linear-gradient(90deg,#000_78%,transparent),linear-gradient(#000_84%,transparent)] min-[62.5rem]:ltr:mask-[linear-gradient(270deg,#000_78%,transparent),linear-gradient(#000_84%,transparent)]">
        {hasWebGL ? (
          <HeroScene
            active={active}
            autoPlay={playing}
            onAdvance={advance}
            onProgress={showProgress}
          />
        ) : null}
        {hasWebGL === false ? (
          <Image
            src={`/hero-scene-${locale}.webp`}
            alt={t("label")}
            fill
            sizes="(max-width: 768px) 100vw, 900px"
            className="object-contain pt-16"
          />
        ) : null}
      </div>

      {/* Placed from the scene's own geometry: the middle of the canvas plus
          how far below it the camera puts the device in front. The picture
          without WebGL is a single one, so there the word only holds its
          space. */}
      <div
        className={cn(
          "relative flex justify-center pt-[calc(max(28svh,11.875rem)+min(25vw,20svh)-4.5rem)] md:pt-[calc(max(35svh,13.75rem)+min(25vw,25svh)-4.5rem)] min-[62.5rem]:absolute min-[62.5rem]:inset-e-0 min-[62.5rem]:top-[min(50%+13.2vw,100%-6rem)] min-[62.5rem]:w-[58%] min-[62.5rem]:pt-0",
          hasWebGL === false && "invisible",
        )}
      >
        {reducedMotion ? (
          word
        ) : (
          <button
            type="button"
            aria-label={t(playing ? "pause" : "play", { name })}
            onClick={() => setPlaying((value) => !value)}
            className="cursor-pointer rounded-lg px-3 outline-none focus-visible:ring-[3px] focus-visible:ring-[#c58af0]"
          >
            {word}
            <span className="mx-auto mt-2 block h-0.5 w-35 overflow-hidden rounded-full bg-[#3a2350]">
              <span
                ref={barRef}
                style={{ transform: "scaleX(0)" }}
                className="block size-full bg-[#b45cf0] ltr:origin-left rtl:origin-right"
              />
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
