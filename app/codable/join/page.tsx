'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CodableJoinPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const trimmed = username.trim();
    if (!trimmed) {
      setError('Please enter your name');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const { saveCodableEntry } = await import('@/lib/storage');
      const entryId = await saveCodableEntry({
        username: trimmed,
        status: 'joined',
        joinedAt: Date.now(),
      });

      sessionStorage.setItem('codable_entry_id', entryId);
      sessionStorage.setItem('codable_username', trimmed);

      router.push('/codable/quiz');
    } catch (err) {
      console.error('Failed to save entry:', err);
      setError('Something went wrong. Please try again.');
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#1a1a1a] text-white flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md text-center">
        <h1 className="text-4xl font-bold tracking-tight mb-3">
          Codable Conference
        </h1>
        <p className="text-[#999] text-lg mb-12">
          Agentic Engineering Audit
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (error) setError('');
              }}
              placeholder="Enter your name"
              autoFocus
              autoComplete="off"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-lg text-white placeholder-[#666] focus:outline-none focus:border-[#ff0066] focus:ring-1 focus:ring-[#ff0066] transition-colors min-h-[44px]"
            />
            {error && (
              <p className="text-red-400 text-sm mt-2 text-left">{error}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-[#ff0066] hover:bg-[#e6005c] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-xl py-4 rounded-xl transition-colors duration-200 min-h-[56px]"
          >
            {submitting ? 'Joining...' : 'Audit Me'}
          </button>
        </form>
      </div>
    </main>
  );
}
