import { defineQuery } from "groq";
import { postFields } from "./posts";

// Same shape as a static image import, so next/image gets the real size and nothing shifts on load.
const image = /* groq */ `
  alt,
  "src": asset->url + "?auto=format&fit=max&w=1600&q=75",
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height
`;

const seoImage = /* groq */ `
  alt,
  "url": asset->url + "?auto=format&fit=max&w=1200&q=75"
`;

export const developmentServiceLinksQuery = defineQuery(/* groq */ `
  *[_type == "developmentService" && defined(slug.current)] | order(title asc) {
    title,
    "slug": slug.current
  }
`);

export const developmentServiceBySlugQuery = defineQuery(/* groq */ `
  *[_type == "developmentService" && slug.current == $slug][0] {
    title,
    "slug": slug.current,
    hero { ..., image { ${image} } },
    statement,
    showcase[] {
      _type == "reference" => @-> { "alt": title, ...featuredImage { ${image} }, "alt": title },
      _type != "reference" => { ${image} }
    },
    flags,
    deliver { ..., cards[] { title, description, icon { ${image} } } },
    process { title, steps[] { title, description, deliverable, icon { ${image} } } },
    difference { intro, cards[] { title, description } },
    projects[] {
      pills[] { label, flag { ${image} } },
      heading,
      paragraphs,
      images[] { ${image} }
    },
    locations { description, items[] { country, code, text, flag { ${image} } } },
    related { title, items[] { title, description, href } },
    faqs[] { question, answer },
    blog { title, description, posts[]->{ ${postFields} } },
    finalCta,
    seo {
      ...,
      ogImage { ${seoImage} },
      twitterImage { ${seoImage} },
      schema { ..., logo { ${seoImage} } }
    }
  }
`);
