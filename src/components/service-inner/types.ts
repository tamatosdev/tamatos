import type { ReactNode } from "react";
import type { StaticImageData } from "next/image";
import type { CaseStudy } from "@/components/CaseStudySection";
import type { BlogPost } from "@/lib/blog";
import type { SeoData } from "@/lib/seo";

export type ServiceLink = { label: string; href: string };
export type ServiceImage = StaticImageData & { alt?: string };
export type FlagList = { title: string; subtitle: string; items: string[] };

/**
 * Everything one inner service page shows. lib/developmentServices builds it from Sanity;
 * a section left empty in the Studio is null and is not rendered.
 */
export type ServicePageContent = {
  slug: string;
  name: string;
  seo?: SeoData;
  hero: {
    title: ReactNode;
    description?: string;
    primary?: ServiceLink;
    secondary?: ServiceLink;
    image?: ServiceImage;
  };
  statement: ReactNode;
  showcase: ServiceImage[];
  flags: {
    title: ReactNode;
    red: FlagList;
    green: FlagList;
    cta: { text: ReactNode; button?: ServiceLink } | null;
  } | null;
  deliver: {
    title: ReactNode;
    description?: string;
    cards: { title: string; description: string; icon?: ServiceImage }[];
    promo: { content: ReactNode; href: string } | null;
  } | null;
  process: {
    title: ReactNode;
    steps: {
      title: string;
      description: string;
      deliverable?: string;
      icon?: ServiceImage;
    }[];
  } | null;
  difference: { intro: string; cards: { title: string; description: string }[] } | null;
  projects: CaseStudy[];
  locations: {
    description?: string;
    items: { country: string; code: string; flag?: ServiceImage; text: string }[];
  } | null;
  related: {
    title: ReactNode;
    items: { title: string; description: string; href: string }[];
  } | null;
  faqs: { question: string; answer: string }[];
  blog: { title: ReactNode; description?: string; posts: BlogPost[] } | null;
  finalCta: {
    title: ReactNode;
    description?: string;
    primary?: ServiceLink;
    secondary?: ServiceLink;
  } | null;
};
