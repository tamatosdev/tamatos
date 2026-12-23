import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceInnerPage from "@/components/service-inner/ServiceInnerPage";
import {
  DEVELOPMENT_PATH,
  getDevelopmentService,
  getDevelopmentServiceList,
} from "@/lib/developmentServices";
import { buildJsonLd, buildPageMetadata, mergeSeo, type SeoData } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import type { ServicePageContent } from "@/components/service-inner/types";

type Props = { params: Promise<{ service: string }> };

const parent = {
  label: "Development",
  href: DEVELOPMENT_PATH,
  accent: "#FC7031",
  accentRgb: "252, 112, 49",
};

// Serve a cached page and refresh it from Sanity at most once a minute.
export const revalidate = 60;

// Pre-render existing pages; ones added in the Studio later render on first visit.
export async function generateStaticParams() {
  const services = await getDevelopmentServiceList();
  return services.map(({ slug }) => ({ service: slug }));
}

function pageSeo(content: ServicePageContent) {
  const defaults: SeoData = {
    metaTitle: `${content.name} Development Services | ${SITE_NAME}`,
    metaDescription: content.hero.description,
    canonicalUrl: `${SITE_URL}${DEVELOPMENT_PATH}/${content.slug}`,
    schema: { type: "webPage", name: content.name },
  };
  return mergeSeo(defaults, content.seo);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const content = await getDevelopmentService((await params).service);
  return content ? buildPageMetadata(pageSeo(content)) : {};
}

export default async function DevelopmentServicePage({ params }: Props) {
  const content = await getDevelopmentService((await params).service);
  if (!content) notFound();
  return (
    <ServiceInnerPage content={content} parent={parent} jsonLd={buildJsonLd(pageSeo(content))} />
  );
}
