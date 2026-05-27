import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

interface ScoreEntry {
  username: string;
  score: number;
  level: number;
  levelName: string;
}

async function fetchUserScore(username: string): Promise<ScoreEntry | null> {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  if (!projectId) return null;

  try {
    const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents:runQuery`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: 'scores-public' }],
          where: {
            fieldFilter: {
              field: { fieldPath: 'username' },
              op: 'EQUAL',
              value: { stringValue: username },
            },
          },
          limit: 1,
        },
      }),
    });

    if (!response.ok) return null;
    const results = await response.json();
    if (!results || !Array.isArray(results) || !results[0]?.document?.fields) return null;

    const fields = results[0].document.fields;
    return {
      username: fields.username?.stringValue || username,
      score: parseInt(fields.score?.integerValue || '0', 10),
      level: parseInt(fields.level?.integerValue || '0', 10),
      levelName: fields.levelName?.stringValue || '',
    };
  } catch {
    return null;
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ username: string }> }
) {
  const { username } = await params;
  const entry = await fetchUserScore(username);

  if (entry) {
    return new ImageResponse(
      (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#1a1a1a',
            fontFamily: 'system-ui, sans-serif',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px',
            }}
          >
            <div style={{ fontSize: 28, color: '#999', letterSpacing: '0.1em' }}>
              AGENTIC ENGINEERING AUDIT
            </div>
            <div style={{ fontSize: 36, color: '#ffffff', fontWeight: 600 }}>
              {entry.username}
            </div>
            <div style={{ fontSize: 140, color: '#ff0066', fontWeight: 800, lineHeight: 1 }}>
              {entry.score}
            </div>
            <div style={{ fontSize: 32, color: '#ffffff', fontWeight: 600 }}>
              Level {entry.level}: {entry.levelName}
            </div>
            <div style={{ fontSize: 22, color: '#666', marginTop: '24px' }}>
              oaseru.dev/audit
            </div>
          </div>
        </div>
      ),
      { width: 1200, height: 630 }
    );
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#1a1a1a',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '24px',
          }}
        >
          <div style={{ fontSize: 48, color: '#ffffff', fontWeight: 700 }}>
            Take the Agentic
          </div>
          <div style={{ fontSize: 48, color: '#ffffff', fontWeight: 700 }}>
            Engineering Audit
          </div>
          <div style={{ fontSize: 28, color: '#ff0066', marginTop: '16px' }}>
            Discover your level on the 0-900 scale
          </div>
          <div style={{ fontSize: 22, color: '#666', marginTop: '16px' }}>
            oaseru.dev/audit
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
