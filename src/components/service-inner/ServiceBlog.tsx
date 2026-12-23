import BlogCard from "@/components/BlogCard";
import { SectionTitle } from "./text";
import type { ServicePageContent } from "./types";

export default function ServiceBlog({ blog }: { blog: NonNullable<ServicePageContent["blog"]> }) {
  return (
    <section className="relative overflow-x-clip py-16 lg:py-24">
      <div className="container relative">
        <SectionTitle>{blog.title}</SectionTitle>
        {blog.description && (
          <p className="mt-5 max-w-[660px] text-[18px] leading-[1.5] tracking-[-0.02em] text-white/85">
            {blog.description}
          </p>
        )}
        <div className="mt-10 grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {blog.posts.map((post) => (
            <BlogCard key={post.id} post={post} italicRole />
          ))}
        </div>
      </div>
    </section>
  );
}
