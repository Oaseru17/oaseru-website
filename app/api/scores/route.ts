import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;

  if (!projectId) {
    return NextResponse.json(
      { error: 'Score submission is temporarily unavailable' },
      { status: 503 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON body' },
      { status: 400 }
    );
  }

  const { username, score, level, levelName, categories } = body;

  if (
    typeof username !== 'string' ||
    username.trim().length < 1 ||
    username.trim().length > 50
  ) {
    return NextResponse.json(
      { error: 'username is required and must be a string between 1 and 50 characters' },
      { status: 400 }
    );
  }

  if (typeof score !== 'number' || score < 0 || score > 900) {
    return NextResponse.json(
      { error: 'score is required and must be a number between 0 and 900' },
      { status: 400 }
    );
  }

  if (typeof level !== 'number' || level < 0 || level > 9) {
    return NextResponse.json(
      { error: 'level is required and must be a number between 0 and 9' },
      { status: 400 }
    );
  }

  const entry = {
    fields: {
      username: { stringValue: username.trim() },
      score: { integerValue: String(score) },
      level: { integerValue: String(level) },
      levelName: { stringValue: typeof levelName === 'string' ? levelName : '' },
      timestamp: { integerValue: String(Date.now()) },
      categories: {
        mapValue: {
          fields: Object.fromEntries(
            Object.entries((categories && typeof categories === 'object' ? categories : {}) as Record<string, number>).map(
              ([k, v]) => [k, { integerValue: String(v) }]
            )
          ),
        },
      },
    },
  };

  try {
    const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
    const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/scores-public?key=${apiKey}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entry),
    });

    if (!response.ok) {
      const text = await response.text();
      console.error('Firestore write failed:', response.status, text);
      return NextResponse.json(
        { error: 'Failed to save score' },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      username: username.trim(),
      profileUrl: '/audit/leaderboard',
    });
  } catch (err) {
    console.error('Firestore request error:', err);
    return NextResponse.json(
      { error: 'Failed to save score' },
      { status: 500 }
    );
  }
}
