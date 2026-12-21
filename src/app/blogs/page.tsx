import React from "react";
import Link from "next/link";
import { BLOG_POSTS } from "@/data/catalog";

export default function BlogsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-2xl sm:text-3xl font-bold text-brand-ink uppercase tracking-wide mb-2">
        Purity Guides &amp; Blog
      </h1>
      <p className="text-sm text-brand-muted mb-8">
        Tips to identify pure Karak Sidr Honey, Bilona Desi Ghee, Brown Sugar, and Chemical-Free Gur.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {BLOG_POSTS.map((post) => (
          <Link
            key={post.slug}
            href={`/blogs/${post.slug}`}
            className="border border-brand-border rounded-xl p-6 bg-white hover:shadow-md transition flex flex-col"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-emerald">
              {post.category} • {post.readTime}
            </span>
            <h2 className="text-base font-bold text-brand-ink mt-2 mb-2">
              {post.title}
            </h2>
            <p className="text-xs text-brand-muted leading-relaxed flex-1">
              {post.excerpt}
            </p>
            <span className="text-xs font-semibold text-brand-emerald mt-4">
              Read Article &rarr;
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
