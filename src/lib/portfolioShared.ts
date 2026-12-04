// Portfolio types and pure helpers, kept apart from lib/portfolio (which imports the Sanity client)
// so the client-side work grid doesn't ship Sanity to the browser.

import type { SeoData } from "@/lib/seo";

export type PortfolioTag = {
  _id: string;
  title: string;
  slug: string;
};

export type PortfolioImage = {
  url?: string;
  alt?: string;
};

export type PortfolioItem = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  orderRank?: string;
  tags?: string[];
  featuredImage?: PortfolioImage;
  hoverImages?: PortfolioImage[];
  services?: PortfolioTag[];
  industries?: PortfolioTag[];
  seo?: SeoData;
};

/** Featured image first, then hover slideshow images (deduped by URL). */
export function getPortfolioCardImages(item: PortfolioItem): PortfolioImage[] {
  const images: PortfolioImage[] = [];
  const seen = new Set<string>();

  for (const image of [item.featuredImage, ...(item.hoverImages ?? [])]) {
    const url = image?.url?.trim();
    if (!url || seen.has(url)) continue;
    seen.add(url);
    images.push({ url, alt: image?.alt });
  }

  return images;
}
export function filterPortfolios(
  items: PortfolioItem[],
  serviceSlug: string | null,
  industrySlug: string | null
): PortfolioItem[] {
  return items.filter((item) => {
    const serviceMatch =
      !serviceSlug || item.services?.some((tag) => tag.slug === serviceSlug);
    const industryMatch =
      !industrySlug || item.industries?.some((tag) => tag.slug === industrySlug);
    return serviceMatch && industryMatch;
  });
}
export function getPortfolioCardTags(item: PortfolioItem): string[] {
  if (item.tags?.length) {
    return item.tags.map((tag) => tag.trim()).filter(Boolean);
  }

  const legacy = [
    ...(item.services?.map((t) => t.title) ?? []),
    ...(item.industries?.map((t) => t.title) ?? []),
  ];
  return [...new Set(legacy)];
}