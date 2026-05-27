'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function AuditLandingPage() {
  const [auditCount, setAuditCount] = useState<number>(0);
  const [firebaseAvailable, setFirebaseAvailable] = useState(false);

  useEffect(() => {
    const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
    if (!projectId) return;

    setFirebaseAvailable(true);

    (async () => {
      try {
        const { getScoreCount } = await import('@/lib/storage');
        const count = await getScoreCount();
        setAuditCount(count);
      } catch {
        setAuditCount(0);
      }
    })();
  }, []);

  return (
    <main className="min-h-screen bg-[#1a1a1a] text-white flex flex-col items-center justify-center px-6 py-20">
      <div className="max-w-2xl w-full text-center space-y-10">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
          Agentic Engineering Audit
        </h1>

        <p className="text-lg md:text-xl text-[#999] max-w-xl mx-auto leading-relaxed">
          Discover your Agentic Engineering Level. 10 questions. 2 minutes.
          Find out where you stand on the 0&ndash;900 scale.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/audit/quiz"
            className="inline-block bg-[#ff0066] hover:bg-[#e6005c] text-white font-bold text-lg px-10 py-5 rounded-xl transition-colors duration-200"
          >
            Audit Me on the Web
          </Link>

          <Link
            href="/tools"
            className="inline-block border border-white text-white font-bold text-lg px-10 py-5 rounded-xl hover:bg-white/10 transition-colors duration-200"
          >
            Download Audit Skill
          </Link>
        </div>

        <div className="pt-6">
          <div className="inline-flex items-center gap-2 text-[#999] text-sm">
            <span className="inline-block w-2 h-2 rounded-full bg-[#ff0066]" />
            <span>
              {firebaseAvailable ? (
                <>{auditCount.toLocaleString()} {auditCount === 1 ? 'person' : 'people'} audited</>
              ) : (
                <>0 people audited</>
              )}
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
