import Image from "next/image";
import asterisk from "@/assets/asteric.png";
import promoPill from "@/assets/service-inner/promo-pill.webp";
import SmartLink from "./SmartLink";
import { SectionTitle } from "./text";
import type { ServicePageContent } from "./types";

export default function ServiceDeliver({
  deliver,
}: {
  deliver: NonNullable<ServicePageContent["deliver"]>;
}) {
  // The orange card fills whatever the last row leaves free, at every breakpoint.
  const promoSpan = `${deliver.cards.length % 2 === 0 ? "md:col-span-2" : ""} ${
    ["lg:col-span-3", "lg:col-span-2", "lg:col-span-1"][deliver.cards.length % 3]
  }`;

  return (
    <section className="relative overflow-x-clip py-16 lg:py-24">
      <div className="container relative">
        <div className="mx-auto max-w-[680px] text-center">
          <SectionTitle>{deliver.title}</SectionTitle>
          <p className="mt-5 text-[18px] leading-[1.5] tracking-[-0.02em] text-white/85">
            {deliver.description}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {deliver.cards.map((card) => (
            <article
              key={card.title}
              className="group relative overflow-hidden rounded-[20px] border border-white/15 bg-white/5 p-8 shadow-[inset_5.33px_4px_10px_0_rgba(255,255,255,0.1)] lg:rounded-[28px] lg:p-10"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(ellipse 130% 110% at 50% 100%, rgba(var(--service-accent-rgb), 0.6) 0%, rgba(var(--service-accent-rgb), 0.24) 42%, transparent 78%)",
                }}
              />
              <div className="relative z-10">
                {card.icon && (
                  <Image
                    src={card.icon}
                    alt=""
                    width={64}
                    height={64}
                    className="h-14 w-14 object-contain lg:h-16 lg:w-16"
                  />
                )}
                <h3 className="mt-6 text-[21.33px] font-medium leading-tight tracking-[-0.03em] text-white lg:text-[23.11px]">
                  {card.title}
                </h3>
                <p className="mt-4 text-[18px] leading-[1.5] tracking-[-0.02em] text-white/70">
                  {card.description}
                </p>
              </div>
            </article>
          ))}

          {deliver.promo && (
            <SmartLink
              href={deliver.promo.href}
              className={`flex items-center rounded-[20px] bg-[var(--service-accent,#FC7031)] p-8 text-[#0A0A0C] lg:rounded-[28px] lg:p-12 ${promoSpan}`}
            >
              <span
                className="font-medium leading-[1.35] tracking-[-0.04em]"
                style={{ fontSize: "clamp(22px, 2.4vw, 34px)" }}
              >
                <Image
                  src={asterisk}
                  alt=""
                  className="mr-[0.25em] inline-block h-[0.95em] w-auto align-[-0.12em] brightness-0"
                />
                <Image
                  src={promoPill}
                  alt=""
                  className="mr-[0.4em] inline-block h-[1em] w-auto rounded-full align-[-0.15em]"
                />
                {deliver.promo.content}
              </span>
            </SmartLink>
          )}
        </div>
      </div>
    </section>
  );
}
