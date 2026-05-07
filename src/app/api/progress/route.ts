import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/progress - Get study progress statistics
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const days = parseInt(searchParams.get('days') || '30');

    const since = new Date();
    since.setDate(since.getDate() - days);

    const sessions = await db.studySession.findMany({
      where: {
        completedAt: { gte: since },
      },
      orderBy: { completedAt: 'desc' },
    });

    const totalSessions = sessions.length;
    const totalQuestions = sessions.reduce((sum, s) => sum + s.questionsAnswered, 0);
    const totalCorrect = sessions.reduce((sum, s) => sum + s.correctAnswers, 0);
    const totalTime = sessions.reduce((sum, s) => sum + s.timeSpent, 0);
    const accuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

    // Group by session type
    const byType: Record<string, { count: number; questions: number; correct: number; time: number }> = {};
    for (const session of sessions) {
      if (!byType[session.sessionType]) {
        byType[session.sessionType] = { count: 0, questions: 0, correct: 0, time: 0 };
      }
      byType[session.sessionType].count++;
      byType[session.sessionType].questions += session.questionsAnswered;
      byType[session.sessionType].correct += session.correctAnswers;
      byType[session.sessionType].time += session.timeSpent;
    }

    // Group by day
    const byDay: Record<string, { questions: number; correct: number; time: number; sessions: number }> = {};
    for (const session of sessions) {
      const day = session.completedAt.toISOString().split('T')[0];
      if (!byDay[day]) {
        byDay[day] = { questions: 0, correct: 0, time: 0, sessions: 0 };
      }
      byDay[day].questions += session.questionsAnswered;
      byDay[day].correct += session.correctAnswers;
      byDay[day].time += session.timeSpent;
      byDay[day].sessions++;
    }

    return NextResponse.json({
      period: `${days} days`,
      totalSessions,
      totalQuestions,
      totalCorrect,
      accuracy,
      totalTimeSeconds: totalTime,
      byType,
      byDay,
    });
  } catch (error) {
    console.error('Progress GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch progress' }, { status: 500 });
  }
}

// POST /api/progress - Record a study session
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sessionType, questionsAnswered, correctAnswers, timeSpent, categories } = body;

    const validTypes = ['assessment', 'exam', 'daily', 'quick-quiz', 'scenario', 'flashcard'];
    if (!validTypes.includes(sessionType)) {
      return NextResponse.json({ error: 'Invalid session type' }, { status: 400 });
    }

    const session = await db.studySession.create({
      data: {
        sessionType,
        questionsAnswered: questionsAnswered || 0,
        correctAnswers: correctAnswers || 0,
        timeSpent: timeSpent || 0,
        categories: typeof categories === 'object' ? JSON.stringify(categories) : '{}',
      },
    });

    return NextResponse.json({ session }, { status: 201 });
  } catch (error) {
    console.error('Progress POST error:', error);
    return NextResponse.json({ error: 'Failed to record study session' }, { status: 500 });
  }
}
