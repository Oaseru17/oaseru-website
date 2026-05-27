import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import blogs from '@/data/blogs.json';
import blogContent from '@/data/blog-content';
import TableOfContents from './TableOfContents';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogs.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogs.find((p) => p.slug === slug);
  if (!post) return { title: 'Not Found' };

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      images: [{ url: '/image.png' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: ['/image.png'],
    },
  };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = blogs.find((p) => p.slug === slug);
  const content = blogContent[slug];

  if (!post || !content) notFound();

  const otherPosts = blogs.filter((p) => p.slug !== slug && p.published).slice(0, 2);

  return (
    <div>
      {/* Accent line */}
      <div className="h-[2px] bg-[#ff0066] w-full mb-10" />

      {/* Article header */}
      <div className="max-w-[1100px] mx-auto mb-10">
        <div className="flex items-center gap-2 text-sm text-[#999] uppercase tracking-[0.1em] mb-4">
          <span className="text-base">{content.emoji}</span>
          <span>{post.category}</span>
        </div>
        <h1 className="text-[3rem] max-md:text-[2rem] font-bold leading-[1.2] mb-4 tracking-[-0.02em]">
          {post.title}
        </h1>
        <div className="text-[0.95rem] text-[#999]">{post.date}</div>
      </div>

      {/* Article content with sidebar */}
      <div className="max-w-[1100px] mx-auto flex items-start relative pt-5">
        {/* Table of contents - hidden on mobile */}
        <TableOfContents items={content.toc} />

        {/* Article body - TRUST BOUNDARY: content.html is authored by site owner in data/blog-content.ts, not user-generated. Safe for dangerouslySetInnerHTML. */}
        <div className="md:ml-[110px] flex-1 pt-0">
          <div
            className="article-body"
            dangerouslySetInnerHTML={{ __html: content.html }}
          />
        </div>
      </div>

      {/* Next posts */}
      <div className="mt-20 pt-10 border-t-2 border-[#333] max-w-[1100px] mx-auto">
        <div className="text-xs font-semibold tracking-[0.1em] uppercase text-[#999] mb-6">
          NEXT POSTS
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {otherPosts.map((p) => (
            <div key={p.slug} className="flex flex-col">
              <Link
                href={`/blog/${p.slug}`}
                className="block text-white hover:text-[#ff0066] transition-colors"
              >
                <span className="text-2xl max-md:text-xl font-bold leading-[1.3] mb-2 block">
                  {p.title}
                  <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">
                    &rarr;
                  </span>
                </span>
                <div className="text-[0.95rem] text-[#999] leading-[1.6] mb-3">
                  {p.description}
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
