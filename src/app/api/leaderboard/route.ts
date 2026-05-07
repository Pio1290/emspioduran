import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/leaderboard - Get leaderboard entries
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const mode = searchParams.get('mode');
    const limit = parseInt(searchParams.get('limit') || '20');

    const where = mode ? { mode } : {};

    const entries = await db.leaderboardEntry.findMany({
      where,
      orderBy: [
        { score: 'desc' },
        { timeTaken: 'asc' },
      ],
      take: limit,
    });

    return NextResponse.json({ entries });
  } catch (error) {
    console.error('Leaderboard GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch leaderboard' }, { status: 500 });
  }
}

// POST /api/leaderboard - Submit a new leaderboard entry
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { playerName, score, totalQuestions, correctAnswers, mode, timeTaken, categories } = body;

    if (typeof score !== 'number' || typeof totalQuestions !== 'number' || typeof correctAnswers !== 'number') {
      return NextResponse.json({ error: 'Invalid score data' }, { status: 400 });
    }

    const validModes = ['practice', 'timed', 'exam'];
    if (!validModes.includes(mode)) {
      return NextResponse.json({ error: 'Invalid mode' }, { status: 400 });
    }

    const entry = await db.leaderboardEntry.create({
      data: {
        playerName: playerName || 'Anonymous EMT',
        score: Math.min(100, Math.max(0, Math.round(score))),
        totalQuestions,
        correctAnswers,
        mode,
        timeTaken: timeTaken || 0,
        categories: typeof categories === 'object' ? JSON.stringify(categories) : '{}',
      },
    });

    // Get the rank of the new entry
    const rank = await db.leaderboardEntry.count({
      where: {
        mode,
        OR: [
          { score: { gt: entry.score } },
          { score: entry.score, timeTaken: { lt: entry.timeTaken } },
        ],
      },
    });

    return NextResponse.json({ entry, rank: rank + 1 }, { status: 201 });
  } catch (error) {
    console.error('Leaderboard POST error:', error);
    return NextResponse.json({ error: 'Failed to submit leaderboard entry' }, { status: 500 });
  }
}
