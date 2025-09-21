import type { Metadata } from "next";

import { BlogCard } from "@/components/BlogCard";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | Loomadesk",
  description: "Insights on virtual assistants, automation, and real estate operations from the Loomadesk team.",
};

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <div className="space-y-12">
      <div className="space-y-4 text-center">
        <h1 className="text-4xl font-semibold text-slate-900">Insights for modern realtors</h1>
        <p className="text-base text-slate-600">
          Practical guidance on outsourcing, automation, and delivering standout client experiences.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <BlogCard
            key={post.slug}
            title={post.title}
            description={post.description}
            date={post.date}
            slug={post.slug}
          />
        ))}
      </div>
    </div>
  );
}
