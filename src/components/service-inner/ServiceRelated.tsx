import Image from "next/image";
import orangeStar from "@/assets/orange-star.png";
import SmartLink from "./SmartLink";
import { Accent, SectionTitle } from "./text";
import type { ServicePageContent } from "./types";

export default function ServiceRelated({
  related,
}: {
  related: NonNullable<ServicePageContent["related"]>;
}) {
  return (
    <section className="relative overflow-x-clip py-16 lg:py-24">
      <div className="container relative">
        <SectionTitle className="max-w-[1000px]">{related.title}</SectionTitle>
        <p className="mt-10 text-[20px] font-medium tracking-[-0.03em] text-white lg:mt-16 lg:text-[22px]">
          Here&apos;s where to go next <Accent>:</Accent>
        </p>

        <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 md:gap-x-16 lg:gap-x-40">
          {related.items.map((item) => (
            <li key={item.title} className="border-b border-white/15">
              <SmartLink
                href={item.href}
                className="group flex h-full items-center gap-5 py-7 lg:py-8"
              >
                <Image
                  src={orangeStar}
                  alt=""
                  width={26}
                  height={26}
                  className="h-6 w-6 shrink-0 object-contain transition-transform duration-500 group-hover:rotate-90"
                />
                <span>
                  <span className="block text-[21.33px] font-medium leading-tight tracking-[-0.03em] text-white transition-colors duration-300 group-hover:text-[var(--service-accent,#FC7031)] lg:text-[23.11px]">
                    {item.title}
                  </span>
                  <span className="mt-2 block max-w-[470px] text-[18px] leading-[1.45] tracking-[-0.02em] text-white/75">
                    {item.description}
                  </span>
                </span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
