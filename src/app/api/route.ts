import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    app: 'TESDA EMS NC II Assessment Review PWA',
    version: '2.1.0',
    endpoints: {
      leaderboard: '/api/leaderboard',
      progress: '/api/progress',
      stats: '/api/stats',
      dailyChallenge: '/api/daily-challenge',
    },
  });
}
