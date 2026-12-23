import { cache, type ReactNode } from "react";
import type { CaseStudy } from "@/components/CaseStudySection";
import StyledText, { type StyledTextValue } from "@/components/service-inner/StyledText";
import type {
  FlagList,
  ServiceImage,
  ServiceLink,
  ServicePageContent,
} from "@/components/service-inner/types";
import { mapSanityPost, type SanityPost } from "@/lib/blog";
import { serviceLinkKey, type ServiceLinks } from "@/lib/routes";
import type { SeoData } from "@/lib/seo";
import { sanityClient } from "@/sanity/lib/client";
import {
  developmentServiceBySlugQuery,
  developmentServiceLinksQuery,
} from "@/sanity/queries/developmentServices";

export const DEVELOPMENT_PATH = "/services/development";

type Nullable<T> = { [K in keyof T]?: T[K] | null };
type RawImage = Nullable<ServiceImage>;

/** What the query returns: anything the editor left empty is null. */
type RawService = {
  title: string;
  slug: string;
  seo?: SeoData | null;
  hero?: Nullable<{
    title: StyledTextValue;
    description: string;
    primary: Nullable<ServiceLink>;
    secondary: Nullable<ServiceLink>;
    image: RawImage;
  }> | null;
  statement?: StyledTextValue | null;
  showcase?: RawImage[] | null;
  flags?: Nullable<{
    title: StyledTextValue;
    red: Nullable<FlagList>;
    green: Nullable<FlagList>;
    ctaText: StyledTextValue;
    ctaButton: Nullable<ServiceLink>;
  }> | null;
  deliver?: Nullable<{
    title: StyledTextValue;
    description: string;
    cards: Nullable<{ title: string; description: string; icon: RawImage }>[];
    promoText: StyledTextValue;
    promoHref: string;
  }> | null;
  process?: Nullable<{
    title: StyledTextValue;
    steps: Nullable<{ title: string; description: string; deliverable: string; icon: RawImage }>[];
  }> | null;
  difference?: Nullable<{
    intro: string;
    cards: Nullable<{ title: string; description: string }>[];
  }> | null;
  projects?:
    | Nullable<{
        pills: Nullable<{ label: string; flag: RawImage }>[];
        heading: string;
        paragraphs: string[];
        images: RawImage[];
      }>[]
    | null;
  locations?: Nullable<{
    description: string;
    items: Nullable<{ country: string; code: string; text: string; flag: RawImage }>[];
  }> | null;
  related?: Nullable<{
    title: StyledTextValue;
    items: Nullable<{ title: string; description: string; href: string }>[];
  }> | null;
  faqs?: Nullable<{ question: string; answer: string }>[] | null;
  blog?: Nullable<{
    title: StyledTextValue;
    description: string;
    posts: (SanityPost | null)[];
  }> | null;
  finalCta?: Nullable<{
    title: StyledTextValue;
    description: string;
    primary: Nullable<ServiceLink>;
    secondary: Nullable<ServiceLink>;
  }> | null;
};

function image(raw?: RawImage | null): ServiceImage | undefined {
  if (!raw?.src || !raw.width || !raw.height) return undefined;
  return { src: raw.src, width: raw.width, height: raw.height, alt: raw.alt ?? "" };
}

function images(raw?: RawImage[] | null): ServiceImage[] {
  return (raw ?? []).map(image).filter((item): item is ServiceImage => !!item);
}

function link(raw?: Nullable<ServiceLink> | null): ServiceLink | undefined {
  const label = raw?.label?.trim();
  const href = raw?.href?.trim();
  return label && href ? { label, href } : undefined;
}

function hasText(value?: StyledTextValue | null): value is StyledTextValue {
  return !!value?.some((block) => block.children?.some((span) => span.text?.trim()));
}

function styled(value?: StyledTextValue | null): ReactNode {
  return hasText(value) ? <StyledText value={value} /> : null;
}

function flagList(raw?: Nullable<FlagList> | null): FlagList {
  return {
    title: raw?.title ?? "",
    subtitle: raw?.subtitle ?? "",
    items: raw?.items ?? [],
  };
}

function project(raw: NonNullable<RawService["projects"]>[number]): CaseStudy {
  const heading = raw.heading ?? "";
  return {
    pills: (raw.pills ?? []).map((pill) => {
      const flag = image(pill.flag);
      return { label: pill.label ?? undefined, flag, flagAlt: flag?.alt };
    }),
    heading,
    paragraphs: raw.paragraphs ?? [],
    // Alt text doubles as the list key in CaseStudySection, so keep it unique.
    images: images(raw.images).map((src, index) => ({
      src,
      alt: src.alt || `${heading} ${index + 1}`,
    })),
  };
}

function toContent(raw: RawService): ServicePageContent {
  const { hero, flags, deliver, process, difference, locations, related, blog, finalCta } = raw;
  // A picked post that was unpublished since comes back as null.
  const posts = (blog?.posts ?? []).filter((post): post is SanityPost => !!post?.slug);
  const red = flagList(flags?.red);
  const green = flagList(flags?.green);

  return {
    slug: raw.slug,
    name: raw.title,
    seo: raw.seo ?? undefined,
    hero: {
      title: styled(hero?.title) ?? raw.title,
      description: hero?.description ?? undefined,
      primary: link(hero?.primary),
      secondary: link(hero?.secondary),
      image: image(hero?.image),
    },
    statement: styled(raw.statement),
    showcase: images(raw.showcase),
    flags:
      red.items.length || green.items.length
        ? {
            title: styled(flags?.title),
            red,
            green,
            cta: hasText(flags?.ctaText)
              ? { text: styled(flags.ctaText), button: link(flags.ctaButton) }
              : null,
          }
        : null,
    deliver: deliver?.cards?.length
      ? {
          title: styled(deliver.title),
          description: deliver.description ?? undefined,
          cards: deliver.cards.map((card) => ({
            title: card.title ?? "",
            description: card.description ?? "",
            icon: image(card.icon),
          })),
          promo: hasText(deliver.promoText)
            ? { content: styled(deliver.promoText), href: deliver.promoHref?.trim() || "/contact" }
            : null,
        }
      : null,
    process: process?.steps?.length
      ? {
          title: styled(process.title),
          steps: process.steps.map((step) => ({
            title: step.title ?? "",
            description: step.description ?? "",
            deliverable: step.deliverable ?? undefined,
            icon: image(step.icon),
          })),
        }
      : null,
    difference: difference?.cards?.length
      ? {
          intro: difference.intro ?? "",
          cards: difference.cards.map((card) => ({
            title: card.title ?? "",
            description: card.description ?? "",
          })),
        }
      : null,
    projects: (raw.projects ?? []).map(project),
    locations: locations?.items?.length
      ? {
          description: locations.description ?? undefined,
          items: locations.items.map((item) => ({
            country: item.country ?? "",
            code: item.code ?? "",
            text: item.text ?? "",
            flag: image(item.flag),
          })),
        }
      : null,
    related: related?.items?.length
      ? {
          title: styled(related.title),
          items: related.items.map((item) => ({
            title: item.title ?? "",
            description: item.description ?? "",
            href: item.href?.trim() || "/contact",
          })),
        }
      : null,
    faqs: (raw.faqs ?? []).flatMap(({ question, answer }) =>
      question && answer ? [{ question, answer }] : [],
    ),
    blog: posts.length
      ? {
          title: styled(blog?.title),
          description: blog?.description ?? undefined,
          posts: posts.map(mapSanityPost),
        }
      : null,
    finalCta: hasText(finalCta?.title)
      ? {
          title: styled(finalCta.title),
          description: finalCta.description ?? undefined,
          primary: link(finalCta.primary),
          secondary: link(finalCta.secondary),
        }
      : null,
  };
}

/** Null when no such page is published. Errors are thrown so a Sanity outage keeps the cached page. */
export const getDevelopmentService = cache(
  async (slug: string): Promise<ServicePageContent | null> => {
    const raw = await sanityClient.fetch<RawService | null>(developmentServiceBySlugQuery, {
      slug,
    });
    return raw ? toContent(raw) : null;
  },
);

export async function getDevelopmentServiceList(): Promise<{ title: string; slug: string }[]> {
  try {
    return await sanityClient.fetch(developmentServiceLinksQuery);
  } catch (error) {
    console.error("Failed to fetch development services:", error);
    return [];
  }
}

/** Page name → path, for menus and cards that list services by name. */
export async function getServiceLinks(): Promise<ServiceLinks> {
  const services = await getDevelopmentServiceList();
  return Object.fromEntries(
    services.map(({ title, slug }) => [serviceLinkKey(title), `${DEVELOPMENT_PATH}/${slug}`]),
  );
}
