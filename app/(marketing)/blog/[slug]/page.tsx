import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getPostBySlug, getPostSlugs } from "@/lib/blog";
import { site } from "@/lib/site";

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = await getPostBySlug(params.slug).catch(() => null);
  if (!post) {
    return {
      title: site.company,
      description: site.seo.description,
    };
  }

  return {
    title: `${post.frontmatter.title} | ${site.company}`,
    description: post.frontmatter.description,
    openGraph: {
      title: `${post.frontmatter.title} | ${site.company}`,
      description: post.frontmatter.description,
      type: "article",
      url: `https://${site.domain}/blog/${post.slug}`,
      images: [
        {
          url: "/og.jpg",
          width: 1200,
          height: 630,
          alt: post.frontmatter.title,
        },
      ],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await getPostBySlug(params.slug).catch(() => null);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl space-y-10">
      <header className="space-y-4">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
          {new Date(post.frontmatter.date).toLocaleDateString()}
        </p>
        <h1 className="text-4xl font-semibold text-slate-900">{post.frontmatter.title}</h1>
        <p className="text-base text-slate-600">{post.frontmatter.description}</p>
      </header>
      <div className="space-y-6 text-base leading-7 text-slate-700 [&>h2]:mt-8 [&>h2]:text-2xl [&>h2]:font-semibold [&>h3]:mt-6 [&>h3]:text-xl [&>ul]:list-disc [&>ul]:space-y-2 [&>ul]:pl-6 [&>ol]:list-decimal [&>ol]:space-y-2 [&>ol]:pl-6 [&>a]:text-blue-600 [&>a]:underline">
        {post.content}
      </div>
    </article>
  );
}
