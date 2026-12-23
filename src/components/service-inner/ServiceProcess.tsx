import Image from "next/image";
import tIcon from "@/assets/t-icon.png";
import { SectionTitle } from "./text";
import type { ServicePageContent } from "./types";

export default function ServiceProcess({
  process,
}: {
  process: NonNullable<ServicePageContent["process"]>;
}) {
  return (
    <section className="relative overflow-x-clip py-16 lg:py-24">
      <div className="container relative">
        <SectionTitle className="mx-auto max-w-[900px] text-center">{process.title}</SectionTitle>

        <div className="relative mt-12 lg:mt-16">
          <div
            aria-hidden
            className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-transparent to-[#0A0A0C] lg:w-40"
          />

          <div className="relative h-12 overflow-hidden" aria-hidden>
            <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-white/50" />
            <div className="absolute left-0 top-1/2 h-12 w-12 -translate-y-1/2 animate-process-icon">
              <Image
                src={tIcon}
                alt=""
                width={48}
                height={48}
                className="h-12 w-12 object-contain"
              />
            </div>
          </div>

          <div className="mt-10 overflow-hidden lg:mt-12">
            <div className="flex w-max animate-process-marquee">
              {[0, 1].map((half) => (
                <ol key={half} className="flex" aria-hidden={half === 1}>
                  {process.steps.map((step, index) => (
                    <li
                      key={index}
                      className="flex w-[330px] shrink-0 items-start gap-4 pr-10 sm:w-[430px] lg:w-[500px] lg:gap-5 lg:pr-16"
                    >
                      {step.icon && (
                        <Image
                          src={step.icon}
                          alt=""
                          width={52}
                          height={52}
                          className="mt-6 h-11 w-11 shrink-0 object-contain lg:h-[52px] lg:w-[52px]"
                        />
                      )}
                      <div>
                        <span className="text-[16px] tracking-[0.1em] text-[var(--service-accent,#FC7031)]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3
                          className="font-medium leading-tight tracking-[-0.03em] text-white"
                          style={{ fontSize: "clamp(24px, 2.2vw, 34px)" }}
                        >
                          {step.title}
                        </h3>
                        <p className="mt-3 text-[18px] leading-[1.45] tracking-[-0.02em] text-white/75">
                          {step.description}
                        </p>
                        {step.deliverable && (
                          <p className="mt-4 text-[18px] leading-[1.45] tracking-[-0.02em] text-white">
                            <span className="text-[var(--service-accent,#FC7031)]">
                              What you get:
                            </span>{" "}
                            {step.deliverable}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
