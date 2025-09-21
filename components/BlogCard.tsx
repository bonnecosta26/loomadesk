import Link from "next/link";
import Image from "next/image";

interface BlogCardProps {
  title: string;
  description: string;
  slug: string;
  date: string;
}

export function BlogCard({ title, description, slug, date }: BlogCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <Image
        src={`/blog/${slug}.svg`}
        alt={`${title} featured image`}
        width={640}
        height={360}
        className="h-48 w-full object-cover"
      />
      <div className="flex flex-1 flex-col space-y-4 p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">{new Date(date).toLocaleDateString()}</p>
        <h3 className="text-xl font-semibold text-slate-900">
          <Link href={`/blog/${slug}`}>{title}</Link>
        </h3>
        <p className="text-sm text-slate-600">{description}</p>
        <Link className="mt-auto text-sm font-semibold text-blue-600" href={`/blog/${slug}`}>
          Read more ?
        </Link>
      </div>
    </article>
  );
}
