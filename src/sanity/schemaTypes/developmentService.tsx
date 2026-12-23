import type { ReactNode } from "react";
import { defineArrayMember, defineField, defineType } from "sanity";

/** Heading text: one line of text with the three highlights the design uses. */
export const styledText = defineType({
  name: "styledText",
  title: "Styled text",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [{ title: "Text", value: "normal" }],
      lists: [],
      marks: {
        annotations: [],
        decorators: [
          {
            title: "Grey italic",
            value: "muted",
            icon: () => <em>i</em>,
            component: ({ children }: { children?: ReactNode }) => (
              <em style={{ opacity: 0.55 }}>{children}</em>
            ),
          },
          {
            title: "Orange",
            value: "accent",
            icon: () => <strong style={{ color: "#FC7031" }}>A</strong>,
            component: ({ children }: { children?: ReactNode }) => (
              <span style={{ color: "#FC7031" }}>{children}</span>
            ),
          },
          {
            title: "Brush underline",
            value: "brush",
            icon: () => <span style={{ borderBottom: "2px solid #FC7031" }}>U</span>,
            component: ({ children }: { children?: ReactNode }) => (
              <span style={{ borderBottom: "2px solid #FC7031" }}>{children}</span>
            ),
          },
        ],
      },
    }),
  ],
});

const styledHelp =
  "Select words and use the toolbar: i = grey italic, A = orange, U = brush underline. Shift+Enter starts a new line on desktop.";

const flagList = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "object",
    options: { collapsible: true },
    fields: [
      defineField({ name: "title", title: "Title", type: "string" }),
      defineField({ name: "subtitle", title: "Subtitle", type: "string" }),
      defineField({
        name: "items",
        title: "Points",
        type: "array",
        of: [defineArrayMember({ type: "string" })],
      }),
    ],
  });

const imageField = (name: string, title: string, description?: string) =>
  defineField({ name, title, type: "imageWithAlt", description });

/** Copy the published Websites page into every new page, so only content and images need editing. */
const SOURCE_SLUG = "websites";

export const developmentService = defineType({
  name: "developmentService",
  title: "Development inner page",
  type: "document",
  initialValue: async (_params, context) => {
    try {
      const source = await context
        .getClient({ apiVersion: "2024-01-01" })
        .fetch<Record<string, unknown> | null>(
          `*[_type == "developmentService" && slug.current == $slug && !(_id in path("drafts.**"))][0]`,
          { slug: SOURCE_SLUG },
        );
      return Object.fromEntries(
        Object.entries(source ?? {}).filter(
          ([key]) => !key.startsWith("_") && !["title", "slug", "seo"].includes(key),
        ),
      );
    } catch {
      return {};
    }
  },
  groups: [
    { name: "page", title: "Page", default: true },
    { name: "hero", title: "Hero" },
    { name: "intro", title: "Intro" },
    { name: "flags", title: "Flags" },
    { name: "deliver", title: "What we deliver" },
    { name: "process", title: "Process" },
    { name: "difference", title: "Difference" },
    { name: "projects", title: "Projects" },
    { name: "locations", title: "Where we work" },
    { name: "related", title: "Related" },
    { name: "faq", title: "FAQs" },
    { name: "blog", title: "Blogs" },
    { name: "cta", title: "Final CTA" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Page name",
      type: "string",
      group: "page",
      description:
        'Shown in the breadcrumb. Use the same name as the Services menu item (e.g. "SaaS Platforms") and the menu, footer and service cards link here by themselves. A new page starts as a copy of Websites: go through every tab and change the content and images.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Page link",
      type: "slug",
      group: "page",
      description: "The page opens at /services/development/<this>",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: "hero",
      title: "Hero",
      type: "object",
      group: "hero",
      fields: [
        defineField({
          name: "title",
          title: "Heading",
          type: "styledText",
          description: styledHelp,
          validation: (rule) => rule.required(),
        }),
        defineField({ name: "description", title: "Text", type: "text", rows: 3 }),
        defineField({ name: "primary", title: "White button", type: "link" }),
        defineField({ name: "secondary", title: "Arrow link", type: "link" }),
        imageField("image", "Image", "Transparent PNG or WebP, about 1360 × 1030 px"),
      ],
    }),

    defineField({
      name: "statement",
      title: "Statement",
      type: "styledText",
      group: "intro",
      description: `${styledHelp} Type the 🙂 emoji where the animated smiley should go.`,
    }),
    defineField({
      name: "showcase",
      title: "Sliding images",
      type: "array",
      group: "intro",
      description:
        "Pick portfolio projects (uses their featured image) or upload images. They alternate square and tall; an even number looks best.",
      of: [
        defineArrayMember({ type: "reference", to: [{ type: "portfolio" }] }),
        defineArrayMember({ type: "imageWithAlt" }),
      ],
    }),

    defineField({
      name: "flags",
      title: "Red and green flags",
      type: "object",
      group: "flags",
      fields: [
        defineField({
          name: "title",
          title: "Heading",
          type: "styledText",
          description: styledHelp,
        }),
        flagList("red", "Red flags"),
        flagList("green", "Green flags"),
        defineField({
          name: "ctaText",
          title: "Strip text",
          type: "styledText",
          description: styledHelp,
        }),
        defineField({ name: "ctaButton", title: "Strip button", type: "link" }),
      ],
    }),

    defineField({
      name: "deliver",
      title: "What we deliver",
      type: "object",
      group: "deliver",
      fields: [
        defineField({
          name: "title",
          title: "Heading",
          type: "styledText",
          description: styledHelp,
        }),
        defineField({ name: "description", title: "Text", type: "text", rows: 3 }),
        defineField({
          name: "cards",
          title: "Cards",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              name: "deliverCard",
              title: "Card",
              fields: [
                defineField({ name: "title", title: "Title", type: "string" }),
                defineField({ name: "description", title: "Text", type: "text", rows: 3 }),
                imageField("icon", "Icon"),
              ],
              preview: { select: { title: "title", subtitle: "description", media: "icon" } },
            }),
          ],
        }),
        defineField({
          name: "promoText",
          title: "Orange card text",
          type: "styledText",
          description: `${styledHelp} Leave empty to hide the card.`,
        }),
        defineField({ name: "promoHref", title: "Orange card link", type: "string" }),
      ],
    }),

    defineField({
      name: "process",
      title: "Process",
      type: "object",
      group: "process",
      fields: [
        defineField({
          name: "title",
          title: "Heading",
          type: "styledText",
          description: styledHelp,
        }),
        defineField({
          name: "steps",
          title: "Steps",
          type: "array",
          description:
            "Numbers are added by themselves. Use at least 4 steps so the slider fills the screen.",
          of: [
            defineArrayMember({
              type: "object",
              name: "processStep",
              title: "Step",
              fields: [
                defineField({ name: "title", title: "Title", type: "string" }),
                defineField({ name: "description", title: "Text", type: "text", rows: 3 }),
                defineField({ name: "deliverable", title: "What you get", type: "string" }),
                imageField("icon", "Icon"),
              ],
              preview: { select: { title: "title", subtitle: "deliverable", media: "icon" } },
            }),
          ],
        }),
      ],
    }),

    defineField({
      name: "difference",
      title: "The Tamatos difference",
      type: "object",
      group: "difference",
      fields: [
        defineField({ name: "intro", title: "Text", type: "text", rows: 2 }),
        defineField({
          name: "cards",
          title: "Cards",
          type: "array",
          description: "The design fits 4 cards.",
          of: [
            defineArrayMember({
              type: "object",
              name: "differenceCard",
              title: "Card",
              fields: [
                defineField({ name: "title", title: "Title", type: "string" }),
                defineField({ name: "description", title: "Text", type: "text", rows: 3 }),
              ],
              preview: { select: { title: "title", subtitle: "description" } },
            }),
          ],
        }),
      ],
    }),

    defineField({
      name: "projects",
      title: "Projects",
      type: "array",
      group: "projects",
      description: "Images look best at 1200 × 925 px. The author field is not shown on this page.",
      of: [defineArrayMember({ type: "caseStudyItem" })],
    }),

    defineField({
      name: "locations",
      title: "Where we work",
      type: "object",
      group: "locations",
      fields: [
        defineField({ name: "description", title: "Text", type: "text", rows: 2 }),
        defineField({
          name: "items",
          title: "Countries",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              name: "locationItem",
              title: "Country",
              fields: [
                defineField({ name: "country", title: "Country", type: "string" }),
                defineField({ name: "code", title: "Short code", type: "string" }),
                imageField("flag", "Flag"),
                defineField({ name: "text", title: "Text", type: "text", rows: 2 }),
              ],
              preview: { select: { title: "country", subtitle: "text", media: "flag" } },
            }),
          ],
        }),
      ],
    }),

    defineField({
      name: "related",
      title: "Related services",
      type: "object",
      group: "related",
      fields: [
        defineField({
          name: "title",
          title: "Heading",
          type: "styledText",
          description: styledHelp,
        }),
        defineField({
          name: "items",
          title: "Links",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              name: "relatedItem",
              title: "Link",
              fields: [
                defineField({ name: "title", title: "Title", type: "string" }),
                defineField({ name: "description", title: "Text", type: "text", rows: 2 }),
                defineField({
                  name: "href",
                  title: "Page link",
                  type: "string",
                  description: "e.g. /services/design",
                }),
              ],
              preview: { select: { title: "title", subtitle: "href" } },
            }),
          ],
        }),
      ],
    }),

    defineField({
      name: "faqs",
      title: "FAQs",
      type: "array",
      group: "faq",
      of: [
        defineArrayMember({
          type: "object",
          name: "faqItem",
          title: "Question",
          fields: [
            defineField({ name: "question", title: "Question", type: "string" }),
            defineField({ name: "answer", title: "Answer", type: "text", rows: 4 }),
          ],
          preview: { select: { title: "question", subtitle: "answer" } },
        }),
      ],
    }),

    defineField({
      name: "blog",
      title: "Blogs",
      type: "object",
      group: "blog",
      fields: [
        defineField({
          name: "title",
          title: "Heading",
          type: "styledText",
          description: styledHelp,
        }),
        defineField({ name: "description", title: "Text", type: "text", rows: 2 }),
        defineField({
          name: "posts",
          title: "Blogs to show on this page",
          type: "array",
          description:
            "Click Add item, search for the blog and pick it. Drag to change the order. Three fit the design; with none picked, the section is hidden.",
          of: [defineArrayMember({ type: "reference", to: [{ type: "post" }] })],
          validation: (rule) => rule.unique().max(6),
        }),
      ],
    }),

    defineField({
      name: "finalCta",
      title: "Final CTA",
      type: "object",
      group: "cta",
      fields: [
        defineField({
          name: "title",
          title: "Heading",
          type: "styledText",
          description: styledHelp,
        }),
        defineField({ name: "description", title: "Text", type: "text", rows: 3 }),
        defineField({ name: "primary", title: "Blue button", type: "link" }),
        defineField({ name: "secondary", title: "Outlined button", type: "link" }),
      ],
    }),

    defineField({ name: "seo", title: "SEO", type: "seoFields", group: "seo" }),
  ],
  preview: {
    select: { title: "title", slug: "slug.current", media: "hero.image" },
    prepare: ({ title, slug, media }) => ({
      title,
      subtitle: slug ? `/services/development/${slug}` : undefined,
      media,
    }),
  },
});
