import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/stats - Get overall application statistics
export async function GET() {
  try {
    const [
      totalLeaderboardEntries,
      totalStudySessions,
      recentSessions,
    ] = await Promise.all([
      db.leaderboardEntry.count(),
      db.studySession.count(),
      db.studySession.findMany({
        take: 5,
        orderBy: { completedAt: 'desc' },
      }),
    ]);

    // Average score across all leaderboard entries
    const allEntries = await db.leaderboardEntry.findMany();
    const avgScore = allEntries.length > 0
      ? Math.round(allEntries.reduce((sum, e) => sum + e.score, 0) / allEntries.length)
      : 0;

    // Top score
    const topScore = allEntries.length > 0
      ? Math.max(...allEntries.map((e) => e.score))
      : 0;

    // Sessions by type
    const sessions = await db.studySession.findMany();
    const sessionsByType: Record<string, number> = {};
    for (const session of sessions) {
      sessionsByType[session.sessionType] = (sessionsByType[session.sessionType] || 0) + 1;
    }

    return NextResponse.json({
      leaderboard: {
        totalEntries: totalLeaderboardEntries,
        averageScore: avgScore,
        topScore,
      },
      study: {
        totalSessions: totalStudySessions,
        sessionsByType,
        recentSessions,
      },
    });
  } catch (error) {
    console.error('Stats GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}
