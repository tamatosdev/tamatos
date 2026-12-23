import Image from "next/image";
import Link from "next/link";
import orangeArrow from "@/assets/orange-arrow.svg";
import leftShade from "@/assets/left-shade.webp";
import SmartLink from "./SmartLink";
import type { ServicePageContent } from "./types";

export default function ServiceHero({
  name,
  parent,
  hero,
}: {
  name: string;
  parent: { label: string; href: string };
  hero: ServicePageContent["hero"];
}) {
  return (
    <section className="relative overflow-x-clip pt-28 pb-12 lg:pt-40 lg:pb-20">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={leftShade.src}
        width={1036}
        height={972}
        alt=""
        className="pointer-events-none absolute left-0 bottom-0 z-0 max-w-none select-none opacity-60"
        aria-hidden
      />

      <div className="container relative z-10">
        <nav
          aria-label="Breadcrumb"
          className="inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-full px-4 py-2 text-[14px] font-medium text-white/70 sm:gap-2 sm:px-5 sm:text-[18px]"
          style={{
            background: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            boxShadow: "inset 5.33px 4px 12px 0px rgba(255, 255, 255, 0.15)",
          }}
        >
          <Link href="/" className="transition-colors duration-200 hover:text-white">
            Home
          </Link>
          <span className="text-white/30">/</span>
          <span>Services</span>
          <span className="text-white/30">/</span>
          <Link href={parent.href} className="transition-colors duration-200 hover:text-white">
            {parent.label}
          </Link>
          <span className="text-white/30">/</span>
          <span className="text-white" aria-current="page">
            {name}
          </span>
        </nav>

        <div className="mt-8 grid items-center gap-10 lg:mt-10 lg:grid-cols-2 lg:gap-8">
          <div>
            <h1
              className="font-medium leading-[1.15] tracking-[-0.04em] text-white"
              style={{ fontSize: "clamp(32px, 4.8vw, 71.11px)" }}
            >
              {hero.title}
            </h1>

            {hero.description && (
              <p className="mt-5 max-w-[560px] text-[18px] leading-[1.55] tracking-[-0.02em] text-white/80 sm:mt-6">
                {hero.description}
              </p>
            )}

            <div className="mt-8 flex flex-col items-start gap-5 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-8">
              {hero.primary && (
                <SmartLink
                  href={hero.primary.href}
                  className="inline-flex items-center justify-center rounded-full bg-white py-3 px-7 text-[18px] font-medium leading-none tracking-[-0.03em] text-[#0A0A0C] transition-colors duration-300 hover:bg-[var(--service-accent,#FC7031)] lg:px-8 lg:py-4"
                >
                  {hero.primary.label}
                </SmartLink>
              )}
              {hero.secondary && (
                <SmartLink
                  href={hero.secondary.href}
                  className="inline-flex items-center gap-3 text-[18px] font-medium leading-none tracking-[-0.03em] text-white transition-colors duration-300 hover:text-white/80"
                >
                  {hero.secondary.label}
                  <Image src={orangeArrow} alt="" width={20} height={16} className="h-4 w-5" />
                </SmartLink>
              )}
            </div>
          </div>

          {hero.image && (
            <div className="relative mx-auto w-full max-w-[460px] lg:mx-0 lg:max-w-none">
              <Image
                src={hero.image}
                alt={hero.image.alt ?? ""}
                sizes="(max-width: 1024px) 460px, 50vw"
                className="h-auto w-full object-contain"
                preload
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
