import Image, { type StaticImageData } from "next/image";
import flagRed from "@/assets/service-inner/flag-red.webp";
import flagGreen from "@/assets/service-inner/flag-green.webp";
import silverArrow from "@/assets/silver-arrow.png";
import SmartLink from "./SmartLink";
import { SectionTitle } from "./text";
import type { FlagList, ServicePageContent } from "./types";

function FlagIcon({ good }: { good: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden
      className="mt-[3px] shrink-0"
    >
      <circle cx="10" cy="10" r="9" fill={good ? "#9DF560" : "#F0605F"} />
      <path
        d={good ? "M6.4 10.3l2.4 2.4 4.8-5" : "M7.3 7.3l5.4 5.4m0-5.4l-5.4 5.4"}
        stroke="#141416"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FlagCard({
  good,
  image,
  card,
}: {
  good: boolean;
  image: StaticImageData;
  card: FlagList;
}) {
  return (
    <article className="rounded-[20px] bg-white/5 p-6 sm:p-8 lg:rounded-[24px] lg:p-10">
      <div className="flex items-start gap-5">
        <Image src={image} alt="" className="h-12 w-auto shrink-0 lg:h-14" sizes="56px" />
        <div>
          <h3
            className="font-medium leading-tight tracking-[-0.03em] text-white"
            style={{ fontSize: "clamp(22px, 2.2vw, 32px)" }}
          >
            {card.title}
          </h3>
          <p className="mt-2 text-[16px] uppercase leading-snug tracking-[-0.02em] text-white/60">
            {card.subtitle}
          </p>
        </div>
      </div>

      <ul className="mt-8 lg:mt-10">
        {card.items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 border-b border-white/12 py-4 text-[18px] leading-[1.45] tracking-[-0.02em] text-white/85 last:border-b-0"
          >
            <FlagIcon good={good} />
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function ServiceFlags({
  flags,
}: {
  flags: NonNullable<ServicePageContent["flags"]>;
}) {
  return (
    <section className="relative overflow-x-clip py-16 lg:py-24">
      <div className="container relative">
        <SectionTitle className="mx-auto max-w-[900px] text-center">{flags.title}</SectionTitle>

        <div className="mx-auto mt-12 grid max-w-[1235px] gap-5 lg:mt-16 lg:grid-cols-2">
          <FlagCard good={false} image={flagRed} card={flags.red} />
          <FlagCard good image={flagGreen} card={flags.green} />
        </div>

        {flags.cta && (
          <div className="relative mx-auto mt-10 max-w-[1235px] overflow-hidden rounded-[20px] bg-gradient-to-r from-[#C9C6FA] to-white lg:mt-16 lg:rounded-[24px]">
            <Image
              src={silverArrow}
              alt=""
              className="pointer-events-none absolute bottom-0 left-3 hidden h-[84%] w-auto object-contain object-bottom md:block"
            />
            <div className="flex flex-col items-start gap-6 p-6 sm:p-8 md:flex-row md:items-center md:justify-between md:py-9 md:pl-[190px] md:pr-10">
              <p className="text-[20px] font-medium leading-[1.4] tracking-[-0.03em] text-[#0A0A0C] lg:text-[22px]">
                {flags.cta.text}
              </p>
              {flags.cta.button && (
                <SmartLink
                  href={flags.cta.button.href}
                  className="inline-flex shrink-0 items-center justify-center rounded-full border border-[#0A0A0C]/30 px-7 py-4 text-[18px] font-medium leading-none tracking-[-0.03em] text-[#0A0A0C] transition-colors duration-300 hover:border-[var(--service-accent,#FC7031)] hover:bg-[var(--service-accent,#FC7031)] lg:px-9 lg:py-5"
                >
                  {flags.cta.button.label}
                </SmartLink>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
