import type { PortableTextBlock } from "@portabletext/types";
import type { SeoData } from "@/lib/seo";
import { sanityClient } from "@/sanity/lib/client";
import { getExcerpt, getReadingTime } from "@/lib/blogFormat";
import {
  postBySlugQuery,
  postsQuery,
  recentPostsQuery,
} from "@/sanity/queries/posts";

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  date: string;
  updatedAt?: string;
  excerpt?: string;
  contentText?: string;
  body?: PortableTextBlock[];
  categories?: { nodes: { name: string }[] };
  featuredImage?: { node: { sourceUrl: string; altText: string } };
  authorGroup?: {
    authorName?: string;
    designation?: string;
    bio?: string;
    authorImage?: { node: { sourceUrl: string } };
    socialProfiles?: { name?: string; url?: string }[];
  };
  seo?: SeoData;
};

/** Only what a listing card shows: post bodies stay on the server instead of riding in the page payload. */
export type BlogListItem = Pick<
  BlogPost,
  "id" | "title" | "slug" | "date" | "categories" | "featuredImage" | "authorGroup"
>;

export function toBlogListItem(post: BlogPost): BlogListItem {
  return {
    id: post.id,
    title: post.title,
    slug: post.slug,
    date: post.date,
    categories: post.categories,
    featuredImage: post.featuredImage,
    authorGroup: post.authorGroup,
  };
}

export type SanityPost = {
  _id: string;
  title: string;
  slug: string;
  publishedAt?: string;
  _updatedAt?: string;
  excerpt?: string;
  body?: PortableTextBlock[];
  categories?: { title: string }[];
  mainImage?: { alt?: string; asset?: { url?: string } };
  author?: {
    name?: string;
    designation?: string;
    bio?: string;
    image?: { asset?: { url?: string } };
    socialProfiles?: { name?: string; url?: string }[];
  };
  seo?: SeoData;
};

function portableTextToPlainText(blocks?: PortableTextBlock[]): string {
  if (!blocks?.length) return "";

  return blocks
    .map((block) => {
      if (block._type !== "block" || !("children" in block) || !Array.isArray(block.children)) {
        return "";
      }

      return block.children
        .map((child) => ("text" in child && typeof child.text === "string" ? child.text : ""))
        .join("");
    })
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

export function mapSanityPost(post: SanityPost): BlogPost {
  const contentText = portableTextToPlainText(post.body);

  return {
    id: post._id,
    title: post.title,
    // Editors sometimes leave a stray space in the slug; it would break the post URL.
    slug: post.slug.trim(),
    date: post.publishedAt ?? new Date().toISOString(),
    updatedAt: post._updatedAt,
    excerpt: post.excerpt,
    contentText,
    body: post.body,
    categories: post.categories?.length
      ? { nodes: post.categories.map((category) => ({ name: category.title })) }
      : undefined,
    featuredImage: post.mainImage?.asset?.url
      ? {
          node: {
            sourceUrl: post.mainImage.asset.url,
            altText: post.mainImage.alt || post.title,
          },
        }
      : undefined,
    authorGroup: post.author
      ? {
          authorName: post.author.name,
          designation: post.author.designation,
          bio: post.author.bio,
          authorImage: post.author.image?.asset?.url
            ? { node: { sourceUrl: post.author.image.asset.url } }
            : undefined,
          socialProfiles: post.author.socialProfiles
            ?.filter((p): p is { name: string; url: string } => Boolean(p?.name && p?.url))
            .map((p) => ({ name: p.name, url: p.url })),
        }
      : undefined,
    seo: post.seo,
  };
}

export async function getPosts(limit?: number): Promise<BlogPost[]> {
  try {
    const posts = limit
      ? await sanityClient.fetch<SanityPost[]>(recentPostsQuery, { limit })
      : await sanityClient.fetch<SanityPost[]>(postsQuery);

    return (posts ?? []).map(mapSanityPost);
  } catch {
    return [];
  }
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const post = await sanityClient.fetch<SanityPost | null>(postBySlugQuery, { slug });
    if (post) return mapSanityPost(post);
    // Fall back for slugs stored with surrounding spaces in Sanity.
    const posts = await getPosts();
    return posts.find((p) => p.slug === slug.trim()) ?? null;
  } catch {
    return null;
  }
}

export async function getNextPost(currentSlug: string): Promise<BlogPost | null> {
  const posts = await getPosts();
  const index = posts.findIndex((post) => post.slug === currentSlug);
  return posts[index + 1] ?? posts[0] ?? null;
}

export function getPostReadingTime(post: BlogPost) {
  const text = post.contentText || post.excerpt || "";
  return text ? getReadingTime(text) : "03 Mins Read";
}

export function getPostExcerpt(post: BlogPost, maxLen = 200) {
  if (post.excerpt) return getExcerpt(post.excerpt, maxLen);
  if (post.contentText) return getExcerpt(post.contentText, maxLen);
  return "";
}

export { formatDate, formatDateNumeric, getExcerpt, getReadingTime } from "@/lib/blogFormat";
