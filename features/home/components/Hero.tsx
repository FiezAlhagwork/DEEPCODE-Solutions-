import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import styles from "./Hero.module.css";
import HeroStage from "./HeroStage";

export default function Hero() {
  const t = useTranslations("hero");

  return (
    <section
      aria-label="Hero Introduction"
      className="relative flex min-h-svh flex-col overflow-hidden bg-[radial-gradient(60vw_46vh_at_50%_42%,#3d126a,transparent_78%)] pt-20 min-[62.5rem]:rtl:bg-[radial-gradient(46vw_60vh_at_32%_52%,#3d126a,transparent_78%),radial-gradient(30vw_34vh_at_82%_68%,#2f0f50,transparent_80%)] min-[62.5rem]:ltr:bg-[radial-gradient(46vw_60vh_at_68%_52%,#3d126a,transparent_78%),radial-gradient(30vw_34vh_at_18%_68%,#2f0f50,transparent_80%)]"
    >
      <HeroStage />

      {/* Below 1000px everything stacks: the scene, its word, then this. Above,
          the text takes the reading side and the scene the other. The inset is
          the design's, wider than the site's `max-w-6xl`: lined up with that,
          the text would run under the devices. */}
      <div className="relative px-[clamp(18px,6vw,100px)] pt-4 pb-6.5 min-[62.5rem]:flex min-[62.5rem]:w-1/2 min-[62.5rem]:flex-1 min-[62.5rem]:flex-col min-[62.5rem]:items-start min-[62.5rem]:justify-center min-[62.5rem]:gap-5.5 min-[62.5rem]:pe-0 min-[62.5rem]:pb-[9vh]">
        {/* Two lines, the second centred under the first. English runs longer,
            so on narrow screens it is set smaller to stay on one line. */}
        <h1 className="mb-2.5 w-fit text-center text-[clamp(20px,6.75vw,58px)] leading-[1.35] font-black whitespace-nowrap text-white ltr:text-[clamp(18px,6.1vw,58px)] ltr:font-bold min-[62.5rem]:mb-0 min-[62.5rem]:text-[clamp(30px,2.95vw,58px)] min-[62.5rem]:leading-[1.28] ltr:min-[62.5rem]:text-[clamp(30px,2.95vw,58px)]">
          {t.rich("title", {
            br: () => <br />,
            hl: (chunks) => <span className="text-[#b45cf0]">{chunks}</span>,
          })}
        </h1>

        <div>
          <p className="mb-5 text-[clamp(15px,4.1vw,20px)] leading-[1.8] text-[#ddd5e4] min-[62.5rem]:mb-6.5 min-[62.5rem]:max-w-[min(440px,36vw)] min-[62.5rem]:text-[clamp(15px,1.15vw,18px)] min-[62.5rem]:leading-[1.9]">
            {t("description")}
          </p>

          <div className="flex items-center gap-[clamp(12px,5vw,28px)] min-[62.5rem]:gap-6.5">
            <Link href="/#contact" className={styles.cta}>
              {t("ctaPrimary")}
              <span className={styles.arrow}>
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M19 12H5M11 6l-6 6 6 6" />
                </svg>
              </span>
            </Link>
            <Link href="/#services" className={styles.link}>
              {t("ctaSecondary")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
