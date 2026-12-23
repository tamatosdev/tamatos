import type { ReactNode } from "react";
import Image from "next/image";
import type { ServiceImage } from "./types";

export default function ServiceStatement({
  children,
  showcase,
}: {
  children: ReactNode;
  showcase: ServiceImage[];
}) {
  return (
    <section className="relative overflow-x-clip pt-6 pb-16 lg:pb-24">
      <div className="container relative">
        <div className="mx-auto mb-12 h-16 w-px bg-white/20 lg:mb-20 lg:h-20" />
        <p
          className="mx-auto max-w-[1040px] text-center font-medium leading-[1.3] tracking-[-0.04em] text-white"
          style={{ fontSize: "clamp(22px, 2.7vw, 40px)" }}
        >
          {children}
        </p>
      </div>

      {showcase.length > 0 && (
        <div className="mt-14 overflow-hidden lg:mt-20">
          {/* Two identical halves, each with its own trailing gap, so the -50% loop is seamless. */}
          <div className="flex w-max animate-marquee" style={{ animationDuration: "50s" }}>
            {[0, 1].map((half) => (
              <div
                key={half}
                className="flex items-center gap-4 pr-4 lg:gap-5 lg:pr-5"
                aria-hidden={half === 1}
              >
                {showcase.map((item, index) => (
                  <div
                    key={index}
                    className="relative shrink-0 overflow-hidden rounded-[20px] lg:rounded-[28px]"
                    style={{
                      width: "clamp(200px, 18vw, 345px)",
                      aspectRatio: index % 2 === 0 ? "1 / 1" : "345 / 485",
                    }}
                  >
                    <Image
                      src={item}
                      alt={half === 0 ? (item.alt ?? "") : ""}
                      fill
                      sizes="(max-width: 1100px) 200px, 345px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
