import Image from "next/image";
import ctaImage from "@/assets/cta-2-shadow.png";
import ctaShadeMobile from "@/assets/cta-shade-mobile.webp";
import SmartLink from "./SmartLink";
import type { ServicePageContent } from "./types";

export default function ServiceFinalCta({
  cta,
}: {
  cta: NonNullable<ServicePageContent["finalCta"]>;
}) {
  return (
    <section className="relative overflow-x-clip py-16 lg:py-28">
      <div className="container relative z-10">
        <div className="relative overflow-hidden rounded-[28px] bg-white px-6 py-10 lg:rounded-[40px] lg:px-[90px] lg:py-[80px]">
          <Image
            src={ctaImage}
            alt=""
            sizes="60vw"
            className="pointer-events-none absolute right-[4%] top-0 hidden w-[60%] select-none object-contain lg:block"
          />
          <Image
            src={ctaShadeMobile}
            alt=""
            className="pointer-events-none absolute right-0 top-0 block h-full w-auto select-none object-right-top opacity-90 lg:hidden"
          />

          <div className="relative z-10">
            <h2
              className="max-w-[720px] font-medium leading-[1.2] tracking-[-0.05em] text-[#0A0A0C]"
              style={{ fontSize: "clamp(28.44px, 4.2vw, 50.06px)" }}
            >
              {cta.title}
            </h2>
            <p className="mt-5 max-w-[620px] text-[18px] leading-[1.5] tracking-[-0.02em] text-[#0A0A0C]/75">
              {cta.description}
            </p>
            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:mt-10 lg:gap-4">
              {cta.primary && (
                <SmartLink
                  href={cta.primary.href}
                  className="inline-flex items-center justify-center rounded-full bg-[#1D17E0] py-4 px-8 text-[18px] font-medium leading-none tracking-[-0.02em] text-white transition-colors duration-300 hover:bg-[#0A0A0C]"
                >
                  {cta.primary.label}
                </SmartLink>
              )}
              {cta.secondary && (
                <SmartLink
                  href={cta.secondary.href}
                  className="inline-flex items-center justify-center rounded-full border border-black/30 bg-white py-4 px-8 text-[18px] font-medium leading-none tracking-[-0.02em] text-[#0A0A0C] transition-colors duration-300 hover:border-[var(--service-accent,#FC7031)] hover:bg-[var(--service-accent,#FC7031)]"
                >
                  {cta.secondary.label}
                </SmartLink>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
