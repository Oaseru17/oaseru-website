'use client';

import { useState } from 'react';
import Link from 'next/link';

interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  time: string;
  number: string;
  published: boolean;
}

const TAGS = ['ALL', 'LEADERSHIP', 'SOFTWARE ENGINEERING', 'SECURITY', 'AI', 'MENTORSHIP'];

export default function BlogGrid({ posts }: { posts: BlogPost[] }) {
  const [activeTag, setActiveTag] = useState('ALL');

  const filtered = activeTag === 'ALL'
    ? posts.filter((p) => p.published)
    : posts.filter((p) => p.published && p.category === activeTag);

  return (
    <>
      <div className="flex flex-wrap gap-2 mb-8">
        {TAGS.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`inline-block px-[18px] py-2 text-sm font-medium tracking-[0.02em] uppercase rounded-[20px] border cursor-pointer transition-all duration-200 ${
              activeTag === tag
                ? 'bg-white/10 border-white/20 text-white'
                : 'bg-white/5 border-white/10 text-white hover:bg-white/10 hover:border-white/20'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-transparent">
        {filtered.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </>
  );
}

function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group relative border border-transparent p-6 min-h-[200px] flex flex-col transition-all duration-300 hover:bg-[rgba(255,255,255,0.02)]">
      {/* Top line from left */}
      <span className="absolute top-0 left-0 h-[2px] w-0 bg-[#8b0000] transition-all duration-300 group-hover:w-full" />
      {/* Right line from top */}
      <span className="absolute top-0 right-0 w-[2px] h-0 bg-[#8b0000] transition-all duration-300 group-hover:h-full" />
      {/* Bottom line from right */}
      <span className="absolute bottom-0 right-0 h-[2px] w-0 bg-[#8b0000] transition-all duration-300 group-hover:w-full z-[1]" />
      {/* Left line from bottom */}
      <span className="absolute bottom-0 left-0 w-[2px] h-0 bg-[#8b0000] transition-all duration-300 group-hover:h-full z-[1]" />

      <Link href={`/blog/${post.slug}`} className="flex flex-col h-full w-full">
        <div className="flex justify-between items-start mb-4 w-full">
          <div className="text-xs tracking-[0.08em] uppercase text-[#999] font-semibold">
            {post.number}
          </div>
          <div className="text-xs tracking-[0.08em] uppercase text-[#999] font-semibold text-right">
            {post.category}
          </div>
        </div>
        <h2 className="text-2xl font-bold mb-3 leading-[1.3] text-white w-full">
          {post.title}
        </h2>
        <p className="text-[0.9rem] text-[#999] leading-[1.6] mb-auto grow w-full">
          {post.description}
        </p>
        <div className="flex justify-between items-end mt-auto pt-6 w-full">
          <time className="text-sm text-[#999]">{post.date}</time>
          <div className="text-sm text-[#999]">{post.time}</div>
        </div>
      </Link>
    </article>
  );
}
