import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/daily-challenge - Get daily challenge results
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const days = parseInt(searchParams.get('days') || '30');

    const since = new Date();
    since.setDate(since.getDate() - days);

    const results = await db.dailyChallengeResult.findMany({
      where: {
        completedAt: { gte: since },
      },
      orderBy: { completedAt: 'desc' },
    });

    const totalCompleted = results.length;
    const avgScore = totalCompleted > 0
      ? Math.round(results.reduce((sum, r) => sum + r.score, 0) / totalCompleted)
      : 0;
    const avgStars = totalCompleted > 0
      ? (results.reduce((sum, r) => sum + r.starRating, 0) / totalCompleted).toFixed(1)
      : '0';

    // Current streak (consecutive days with a result ending today)
    const today = new Date().toISOString().split('T')[0];
    let streak = 0;
    const dateSet = new Set(results.map((r) => r.date));
    const checkDate = new Date();
    // Check if today has a result; if not, start from yesterday
    if (!dateSet.has(today)) {
      checkDate.setDate(checkDate.getDate() - 1);
    }
    while (dateSet.has(checkDate.toISOString().split('T')[0])) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    }

    return NextResponse.json({
      totalCompleted,
      averageScore: avgScore,
      averageStars: avgStars,
      currentStreak: streak,
      results,
    });
  } catch (error) {
    console.error('Daily challenge GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch daily challenge results' }, { status: 500 });
  }
}

// POST /api/daily-challenge - Submit daily challenge result
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { date, score, totalQuestions, starRating } = body;

    if (!date || typeof score !== 'number') {
      return NextResponse.json({ error: 'Date and score are required' }, { status: 400 });
    }

    // Upsert - only one result per day
    const result = await db.dailyChallengeResult.upsert({
      where: { date },
      update: {
        score: Math.max(score, 0),
        totalQuestions: totalQuestions || 0,
        starRating: Math.min(5, Math.max(0, starRating || 0)),
      },
      create: {
        date,
        score: Math.max(score, 0),
        totalQuestions: totalQuestions || 0,
        starRating: Math.min(5, Math.max(0, starRating || 0)),
      },
    });

    return NextResponse.json({ result }, { status: 201 });
  } catch (error) {
    console.error('Daily challenge POST error:', error);
    return NextResponse.json({ error: 'Failed to submit daily challenge result' }, { status: 500 });
  }
}
