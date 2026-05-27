import Link from 'next/link';
import blogs from '@/data/blogs.json';
import levels from '@/data/levels.json';
import BlogGrid from '@/components/BlogGrid';

export default function Home() {
  return (
    <div>
      {/* Header Section */}
      <header className="mb-15">
        <div className="h-[2px] bg-[#ff0066] w-[100px] mt-2" />
        <h1 className="text-[3.5rem] font-bold mb-5 pt-5 tracking-[-0.03em] leading-[1.1] md:text-[3.5rem] max-md:text-[2rem]">
          Precious Oaseru Osaro
        </h1>
        <div className="flex flex-wrap gap-3 mb-6 text-[0.9rem]">
          <span className="text-[#999] uppercase tracking-[0.05em] font-medium">LEADERSHIP</span>
          <span className="text-[#999]">&middot;</span>
          <span className="text-[#999] uppercase tracking-[0.05em] font-medium">SOFTWARE ENGINEERING</span>
          <span className="text-[#999]">&middot;</span>
          <span className="text-[#999] uppercase tracking-[0.05em] font-medium">SECURITY</span>
          <span className="text-[#999]">&middot;</span>
          <span className="text-[#999] uppercase tracking-[0.05em] font-medium">AI</span>
          <span className="text-[#999]">&middot;</span>
          <span className="text-[#999] uppercase tracking-[0.05em] font-medium">MENTORSHIP</span>
        </div>
        <div className="text-[0.95rem] text-[#999] leading-[1.7] mb-15">
          <p>
            <strong className="text-white font-semibold">Precious Oaseru Osaro</strong>{' '}
            is an engineering leader who enjoys building products, solving hard problems, and developing high-performing teams that solve problems.
            He is currently building projects like <a href="https://justrever.com" className="text-[#ff6b6b] font-semibold hover:text-[#ff8787] hover:underline">JustRever</a>&mdash;an AI-powered scam protection platform and <a href="https://memory.com" className="text-[#ff6b6b] font-semibold hover:text-[#ff8787] hover:underline">Memory</a>, a product designed to help our memories live forever.
            Precious explores the future of engineering leadership, software development and team culture. And also loves to mentor and help others learn and grow.
          </p>
        </div>
      </header>

      {/* Audit Me CTA */}
      <section className="mb-20 py-12 px-8 border border-white/10 rounded-lg text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Most developers score below 300. Where are you?
        </h2>
        <p className="text-[#999] mb-6 max-w-lg mx-auto">
          Take the Agentic Engineering Audit and discover your level across 10 categories of AI-powered engineering mastery.
        </p>
        <Link
          href="/audit"
          className="inline-block px-8 py-3 bg-[#ff0066] text-white font-semibold rounded-full text-base hover:bg-[#e6005c] transition-colors"
        >
          Take the Audit
        </Link>
      </section>

      {/* Blog Section */}
      <section className="mt-20">
        <BlogGrid posts={blogs} />
        <p className="mt-10 mb-15 text-center text-[0.95rem]">
          <Link href="/blog" className="text-white hover:text-[#ff0066] transition-colors">
            View All Posts &rarr;
          </Link>
        </p>
      </section>

      {/* Levels Preview */}
      <section className="mt-20 mb-10">
        <h2 className="text-xs font-semibold tracking-[0.08em] text-[#999] uppercase mb-6">
          The 10 Levels of Agentic Engineering
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {levels.map((level) => (
            <Link
              key={level.level}
              href="/audit"
              className="group border border-white/10 rounded-lg p-4 hover:border-white/20 hover:bg-white/[0.02] transition-all duration-200"
            >
              <div className="text-xs text-[#999] font-semibold mb-1">L{level.level}</div>
              <div className="text-sm font-bold text-white mb-1">{level.name}</div>
              <div className="text-xs text-[#999] leading-[1.4]">
                {level.minScore}&ndash;{level.maxScore}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
