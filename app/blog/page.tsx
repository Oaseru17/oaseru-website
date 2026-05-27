import type { Metadata } from 'next';
import blogs from '@/data/blogs.json';
import BlogGrid from '@/components/BlogGrid';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Articles on engineering leadership, software development, AI, security, and mentorship by Precious Oaseru Osaro.',
};

export default function BlogPage() {
  return (
    <div>
      <header className="mb-12 mt-6">
        <div className="h-[2px] bg-[#ff0066] w-[100px] mb-6" />
        <h1 className="text-[2.5rem] font-bold mb-4 tracking-[-0.02em] leading-[1.2]">Blog</h1>
        <p className="text-[0.95rem] text-[#999] leading-[1.7] max-w-2xl">
          Exploring the future of engineering leadership, software development, security, AI, and team culture.
        </p>
      </header>

      <section>
        <BlogGrid posts={blogs} />
      </section>
    </div>
  );
}
