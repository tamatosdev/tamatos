import Link from "next/link";
import BlogCard from "@/components/BlogCard";
import { getPosts } from "@/lib/blog";
import type { HomeBlogData } from "@/lib/home";

export default async function BlogSection({ data }: { data?: HomeBlogData }) {
  const limit = data?.postsLimit ?? 3;
  const posts = await getPosts(limit);

  if (!posts.length) return null;

  const headingBefore = "The";
  const headingEmphasis = "internet";
  const description =
    data?.description?.trim() ||
    "Read what we're learning, questioning and thinking about.";
  const buttonLabel = data?.button?.label ?? "Read More";
  const buttonHref = data?.button?.href ?? "/blog";

  return (
    <section className="container py-14 lg:py-24">
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 sm:gap-0 mb-8 md:mb-12">
        <div className="max-w-[962px]">
          <h2
            className="text-white font-medium leading-[1.2]"
            style={{ fontSize: "clamp(28.44px, 3.13vw, 50.06px)", letterSpacing: "-0.05em" }}
          >
            <span className="block">
              {headingBefore}{" "}
              <em className="italic text-white/50 font-medium">{headingEmphasis}</em> does
            </span>
            <span className="block">
              not stand still, neither do we
              <span className="text-[#9DF560]">.</span>
            </span>
          </h2>
          <p
            className="mt-4 text-white/60 font-normal leading-relaxed"
            style={{ fontSize: "18px", letterSpacing: "-0.02em" }}
          >
            {description}
          </p>
        </div>
        <Link
          href={buttonHref}
          className="text-white/100 font-normal hover:bg-white hover:text-black transition-colors duration-200 shrink-0 px-[40px] py-[10px] border border-white/40 rounded-full"
          style={{ fontSize: "clamp(18px, 1.2vw, 18px)", letterSpacing: "-0.03em" }}
        >
          {buttonLabel}
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {posts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}
