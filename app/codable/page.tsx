'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { QRCodeSVG } from 'qrcode.react';
import type { CodableEntry } from '@/lib/storage';

function StatusDot({ status }: { status: CodableEntry['status'] }) {
  const colors: Record<string, string> = {
    joined: 'bg-gray-400',
    answering: 'bg-yellow-400',
    submitted: 'bg-green-400',
  };
  return <span className={`inline-block w-2.5 h-2.5 rounded-full flex-shrink-0 ${colors[status] || 'bg-gray-400'}`} />;
}

function StatusLabel({ status }: { status: CodableEntry['status'] }) {
  const labels: Record<string, string> = {
    joined: 'Just Joined',
    answering: 'Answering...',
    submitted: 'Submitted',
  };
  const colors: Record<string, string> = {
    joined: 'text-gray-400',
    answering: 'text-yellow-400',
    submitted: 'text-green-400',
  };
  return <span className={`text-sm ${colors[status] || 'text-gray-400'}`}>{labels[status] || status}</span>;
}

export default function CodablePresenterPage() {
  const router = useRouter();
  const [entries, setEntries] = useState<CodableEntry[]>([]);
  const [firebaseAvailable, setFirebaseAvailable] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
    if (!projectId) {
      setLoading(false);
      return;
    }

    setFirebaseAvailable(true);

    let unsubscribe: (() => void) | undefined;

    (async () => {
      try {
        const { subscribeToCodable } = await import('@/lib/storage');
        unsubscribe = subscribeToCodable((data) => {
          const sorted = [...data].sort((a, b) => (b.joinedAt || 0) - (a.joinedAt || 0));
          setEntries(sorted);
          setLoading(false);
        });
      } catch {
        setLoading(false);
      }
    })();

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  const participantCount = entries.length;

  if (!firebaseAvailable && !loading) {
    return (
      <main className="min-h-screen bg-[#1a1a1a] text-white flex items-center justify-center px-6">
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold">Firebase Not Configured</h1>
          <p className="text-[#999] text-lg max-w-md">
            Set the NEXT_PUBLIC_FIREBASE_PROJECT_ID environment variable to enable the live conference view.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#1a1a1a] text-white flex flex-col">
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Left side - QR code */}
        <div className="lg:w-[40%] flex flex-col items-center justify-center p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-white/10">
          <div className="bg-white p-4 rounded-2xl mb-6">
            <QRCodeSVG
              value="https://oaseru.dev/codable/join"
              size={220}
              bgColor="#ffffff"
              fgColor="#000000"
              level="M"
            />
          </div>

          <p className="text-2xl font-bold mb-2">Scan to Join</p>
          <p className="text-[#ff0066] text-xl font-mono tracking-wide">oaseru.dev/codable/join</p>
        </div>

        {/* Right side - Participant feed */}
        <div className="lg:w-[60%] flex flex-col p-8 lg:p-12">
          <div className="text-center lg:text-left mb-10">
            <div className="text-8xl lg:text-9xl font-bold text-[#ff0066] leading-none">
              {participantCount}
            </div>
            <div className="text-2xl text-[#999] mt-2 font-medium">
              Participant{participantCount !== 1 ? 's' : ''}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 max-h-[50vh] lg:max-h-none">
            {loading ? (
              <div className="text-[#999] text-center py-8">Connecting...</div>
            ) : entries.length === 0 ? (
              <div className="text-[#999] text-center py-8 text-lg">
                Waiting for participants to join...
              </div>
            ) : (
              entries.map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg bg-white/5 border border-white/5"
                >
                  <StatusDot status={entry.status} />
                  <span className="text-white font-medium text-lg flex-1 truncate">
                    {entry.username}
                  </span>
                  <StatusLabel status={entry.status} />
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Show Results button */}
      <div className="p-6 border-t border-white/10">
        <button
          onClick={() => router.push('/codable/scoreboard')}
          className="w-full bg-[#ff0066] hover:bg-[#e6005c] text-white font-bold text-xl py-5 rounded-xl transition-colors duration-200"
        >
          Show Results
        </button>
      </div>
    </main>
  );
}
