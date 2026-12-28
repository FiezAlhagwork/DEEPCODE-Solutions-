import { Crosshair, Rocket } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import HeroStage from "./HeroStage";

const ctaClassName =
  "h-auto rounded-full px-4 py-3 text-[14px] font-bold max-md:w-auto max-md:grow has-[>svg]:px-4 md:text-[17px] md:has-[>svg]:px-5 min-[62.5rem]:py-3 min-[62.5rem]:text-[15px] min-[62.5rem]:has-[>svg]:px-6";

export default function Hero() {
  const t = useTranslations("hero");

  return (
    <section
      aria-label="Hero Introduction"
      className="relative flex min-h-svh flex-col overflow-hidden bg-[radial-gradient(60vw_46vh_at_50%_42%,#3d126a,transparent_78%)] pt-20 min-[62.5rem]:rtl:bg-[radial-gradient(46vw_60vh_at_32%_52%,#3d126a,transparent_78%),radial-gradient(30vw_34vh_at_82%_68%,#2f0f50,transparent_80%)] min-[62.5rem]:ltr:bg-[radial-gradient(46vw_60vh_at_68%_52%,#3d126a,transparent_78%),radial-gradient(30vw_34vh_at_18%_68%,#2f0f50,transparent_80%)]"
    >
      <HeroStage />

      {/* Above 1000px the text takes the reading side and the scene the other.
          Its inset is the design's, wider than the site's `max-w-6xl`: lined up
          with that, the text would run under the devices. */}
      <div className="relative mx-auto mt-auto flex w-full max-w-6xl flex-col gap-5 px-6 pt-5.5 pb-7 md:pb-10 min-[62.5rem]:mx-0 min-[62.5rem]:mt-0 min-[62.5rem]:w-[47%] min-[62.5rem]:max-w-none min-[62.5rem]:flex-1 min-[62.5rem]:justify-center min-[62.5rem]:ps-[min(6vw,100px)] min-[62.5rem]:pe-0 min-[62.5rem]:pb-[9vh]">
        {/* English runs longer than Arabic, so it is set a size smaller. */}
        <h1 className="text-[28px] leading-[1.32] font-black text-white md:text-[clamp(38px,4.4vw,64px)] ltr:text-[25px] ltr:font-bold ltr:md:text-[clamp(34px,3.5vw,50px)] min-[62.5rem]:text-[clamp(38px,3.7vw,66px)] min-[62.5rem]:leading-[1.28] ltr:min-[62.5rem]:text-[clamp(28px,2.7vw,50px)]">
          {t.rich("title", {
            br: () => <br />,
            hl: (chunks) => <span className="text-[#b45cf0]">{chunks}</span>,
          })}
        </h1>

        <div>
          <p className="mb-5 text-[14px] leading-[1.9] text-[#ddd5e4] md:text-lg md:leading-[1.9] min-[62.5rem]:mb-6.5 min-[62.5rem]:max-w-[min(36vw,27.5rem)] min-[62.5rem]:text-[clamp(15px,1.15vw,18px)]">
            {t("description")}
          </p>

          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" variant="glassPrimary" className={ctaClassName}>
              <Link href="/#contact">
                <Rocket className="size-5" /> {t("ctaPrimary")}
              </Link>
            </Button>
            <Button asChild size="lg" variant="glass" className={ctaClassName}>
              <Link href="/#services">
                <Crosshair className="size-5" />
                {t("ctaSecondary")}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
