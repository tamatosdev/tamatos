import Link from "next/link";
import { formatDate, getPostReadingTime, type BlogPost } from "@/lib/blog";

const sized = (url: string, width: number) => `${url}?auto=format&fit=max&w=${width}&q=75`;

export default function BlogCard({
  post,
  italicRole = false,
}: {
  post: BlogPost;
  italicRole?: boolean;
}) {
  const authorGroup = post.authorGroup;

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col rounded-[20px] overflow-hidden transition-transform duration-300"
    >
      <div className="relative overflow-hidden rounded-[20px]" style={{ height: "225px" }}>
        {post.featuredImage?.node?.sourceUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={sized(post.featuredImage.node.sourceUrl, 960)}
            loading="lazy"
            alt={post.featuredImage.node.altText || post.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-white/5" />
        )}
      </div>

      <div className="flex flex-col gap-3 p-0 pt-5 flex-1">
        <p
          className="text-white/80 font-medium"
          style={{ fontSize: "18px", letterSpacing: "-0.02em" }}
        >
          {formatDate(post.date)}&nbsp;&nbsp;•&nbsp;&nbsp;{getPostReadingTime(post)}
        </p>
        <h3
          className="text-white font-semibold leading-tight flex-1"
          style={{ fontSize: "clamp(18px, 1.25vw, 21.33px)", letterSpacing: "-0.03em" }}
        >
          {post.title}
        </h3>
        <div className="flex items-center gap-3 pt-6">
          {authorGroup?.authorImage?.node?.sourceUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={sized(authorGroup.authorImage.node.sourceUrl, 150)}
              loading="lazy"
              alt={authorGroup.authorName || "Author"}
              className="w-[50px] h-[50px] rounded-full object-cover shrink-0"
            />
          ) : (
            <div className="w-9 h-9 rounded-full bg-white/20 shrink-0" />
          )}
          <div>
            <p
              className="text-white font-medium leading-tight"
              style={{ fontSize: "18px", letterSpacing: "-0.02em" }}
            >
              {authorGroup?.authorName ?? "Tamatos"}
            </p>
            {authorGroup?.designation ? (
              <p
                className={`text-white/55 font-normal mt-0.5 ${italicRole ? "italic" : ""}`}
                style={{ fontSize: "16px", letterSpacing: "-0.02em" }}
              >
                {authorGroup.designation}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </Link>
  );
}
