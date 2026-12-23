import Image from "next/image";
import mapImage from "@/assets/map-image.png";
import { Accent, Muted, SectionTitle } from "./text";
import type { ServicePageContent } from "./types";

export default function ServiceLocations({
  locations,
}: {
  locations: NonNullable<ServicePageContent["locations"]>;
}) {
  return (
    <section className="relative overflow-x-clip py-16 lg:py-24">
      <div className="container relative">
        <Image
          src={mapImage}
          alt=""
          sizes="(max-width: 1440px) 100vw, 1440px"
          className="pointer-events-none absolute left-1/2 top-0 h-auto w-full max-w-none -translate-x-1/2 select-none"
        />
        <div className="relative">
          <div className="mx-auto max-w-[760px] pt-8 text-center lg:pt-24">
            <SectionTitle>
              Where <Muted>we</Muted> work<Accent>.</Accent>
            </SectionTitle>
            <p className="mt-5 text-[18px] leading-[1.5] tracking-[-0.02em] text-white/85">
              {locations.description}
            </p>
          </div>

          <ul className="mt-10 flex flex-wrap justify-center gap-5 lg:mt-14">
            {locations.items.map((item) => (
              <li
                key={item.country}
                className="service-location rounded-[20px] border border-white/15 bg-[#161618]/90 p-6 shadow-[inset_5.33px_4px_10px_0_rgba(255,255,255,0.08)] lg:rounded-[28px] lg:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  {item.flag && (
                    <Image
                      src={item.flag}
                      alt=""
                      width={34}
                      height={22}
                      className="h-[22px] w-[34px] rounded-[4px] object-cover"
                    />
                  )}
                  <span className="ml-auto text-[24px] leading-none tracking-[-0.03em] text-white/40 lg:text-[28px]">
                    {item.code}
                  </span>
                </div>
                <h3 className="mt-3 text-[24px] font-medium leading-tight tracking-[-0.03em] text-white lg:text-[28px]">
                  {item.country}
                </h3>
                <p className="mt-3 text-[18px] leading-[1.45] tracking-[-0.02em] text-white/60">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
