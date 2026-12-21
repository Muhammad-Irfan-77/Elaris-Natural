import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/data/catalog";

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-5">
      <Link
        href="/blogs"
        className="text-xs font-semibold text-brand-emerald hover:underline"
      >
        &larr; Back to Blogs
      </Link>
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald">
          {post.category} • {post.date}
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-brand-ink mt-2">
          {post.title}
        </h1>
        <p className="text-xs text-brand-muted mt-1">
          By {post.author} • {post.readTime}
        </p>
      </div>
      <div className="space-y-4 text-sm sm:text-base text-brand-ink leading-relaxed pt-4 border-t border-brand-border">
        {post.content.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </article>
  );
}
