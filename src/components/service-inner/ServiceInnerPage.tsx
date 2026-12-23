import CaseStudySection from "@/components/CaseStudySection";
import DevelopmentDifferenceSection from "@/components/DevelopmentDifferenceSection";
import DevelopmentFaqSection from "@/components/DevelopmentFaqSection";
import DevelopmentTechMarqueeSection from "@/components/DevelopmentTechMarqueeSection";
import Industries from "@/components/Industries";
import JsonLd from "@/components/JsonLd";
import ReviewTab from "@/components/ReviewTab";
import StatsSection from "@/components/StatsSection";
import { getHomePage } from "@/lib/home";
import blogShade from "@/assets/blog-shade-1440.webp";
import shade4 from "@/assets/Shade-4.webp";
import servicesShade from "@/assets/services-shade.webp";
import ServiceBlog from "./ServiceBlog";
import ServiceDeliver from "./ServiceDeliver";
import ServiceFinalCta from "./ServiceFinalCta";
import ServiceFlags from "./ServiceFlags";
import ServiceHero from "./ServiceHero";
import ServiceLocations from "./ServiceLocations";
import ServiceProcess from "./ServiceProcess";
import ServiceRelated from "./ServiceRelated";
import ServiceStatement from "./ServiceStatement";
import type { ServicePageContent } from "./types";

const fadeFromLeft =
  "radial-gradient(ellipse 75% 70% at 20% 50%, #000 0%, #000 32%, transparent 72%)";
const fadeFromRight =
  "radial-gradient(ellipse 75% 70% at 80% 50%, #000 0%, #000 32%, transparent 72%)";

/** Soft glows down the page, alternating sides. */
const shades = [
  { side: "left", top: "2%" },
  { side: "right", top: "13%" },
  { side: "left", top: "26%" },
  { side: "right", top: "38%" },
  { side: "left", top: "52%" },
  { side: "right", top: "66%" },
  { side: "left", top: "78%" },
  { side: "right", top: "90%" },
] as const;

export type ServiceParent = {
  label: string;
  href: string;
  accent: string;
  /** Same colour as "r, g, b". */
  accentRgb: string;
};

export default async function ServiceInnerPage({
  content,
  parent,
  jsonLd,
}: {
  content: ServicePageContent;
  parent: ServiceParent;
  jsonLd: Record<string, unknown> | null;
}) {
  const home = await getHomePage();

  return (
    <main
      className="relative"
      style={{
        overflowX: "clip",
        ["--service-accent" as string]: parent.accent,
        ["--service-accent-rgb" as string]: parent.accentRgb,
      }}
    >
      <JsonLd data={jsonLd} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={servicesShade.src}
        width={1920}
        height={3000}
        alt=""
        className="pointer-events-none absolute right-0 top-0 z-0 max-w-none select-none object-right-top"
        aria-hidden
      />

      <div className="relative z-10">
        <ServiceHero name={content.name} parent={parent} hero={content.hero} />
      </div>

      <div className="relative overflow-x-clip">
        <div className="pointer-events-none absolute inset-0 z-0 select-none" aria-hidden>
          {shades.map(({ side, top }) => {
            const mask = side === "left" ? fadeFromLeft : fadeFromRight;
            return (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={top}
                src={side === "left" ? shade4.src : blogShade.src}
                alt=""
                loading="lazy"
                decoding="async"
                className={`absolute h-auto w-[min(56vw,700px)] max-w-none ${
                  side === "left" ? "left-[-6%] opacity-90" : "right-[-8%] opacity-60"
                }`}
                style={{ top, WebkitMaskImage: mask, maskImage: mask }}
              />
            );
          })}
        </div>

        <div className="relative z-10">
          <ServiceStatement showcase={content.showcase}>{content.statement}</ServiceStatement>
          {content.flags && <ServiceFlags flags={content.flags} />}
          {content.deliver && <ServiceDeliver deliver={content.deliver} />}
          {content.process && <ServiceProcess process={content.process} />}
          {content.difference && <DevelopmentDifferenceSection {...content.difference} />}
          <StatsSection data={home?.stats} showHeading />
          {content.projects.length > 0 && <CaseStudySection studies={content.projects} />}
          <ReviewTab data={home?.reviews} variant="about" />
          <DevelopmentTechMarqueeSection />
          <Industries data={home?.industries} />
          {content.locations && <ServiceLocations locations={content.locations} />}
          {content.related && <ServiceRelated related={content.related} />}
          {content.faqs.length > 0 && <DevelopmentFaqSection faqs={content.faqs} />}
          {content.blog && <ServiceBlog blog={content.blog} />}
        </div>
      </div>

      {content.finalCta && <ServiceFinalCta cta={content.finalCta} />}
    </main>
  );
}
