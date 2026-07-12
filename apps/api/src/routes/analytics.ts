import { Router, Response } from 'express';
import { prisma } from '@placementgpt/database';
import { authMiddleware, AuthRequest } from '../middleware/auth';

export const analyticsRouter = Router();

// GET /api/analytics/overview - Dashboard overview data
analyticsRouter.get('/overview', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId!;

    // Fetch all data in parallel
    const [
      totalAttempts,
      acceptedAttempts,
      topicProgress,
      recentActivity,
      skillScores,
      readiness,
      profile,
    ] = await Promise.all([
      prisma.questionAttempt.count({ where: { userId } }),
      prisma.questionAttempt.count({ where: { userId, status: 'ACCEPTED' } }),
      prisma.userProgress.findMany({
        where: { userId },
        include: { topic: true },
      }),
      prisma.dailyActivity.findMany({
        where: { userId },
        orderBy: { date: 'desc' },
        take: 30,
      }),
      prisma.skillScore.findMany({ where: { userId } }),
      prisma.placementReadiness.findFirst({
        where: { userId },
        orderBy: { calculatedAt: 'desc' },
      }),
      prisma.userProfile.findUnique({ where: { userId } }),
    ]);

    // Calculate streak
    let currentStreak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < recentActivity.length; i++) {
      const activityDate = new Date(recentActivity[i].date);
      activityDate.setHours(0, 0, 0, 0);
      const expectedDate = new Date(today);
      expectedDate.setDate(expectedDate.getDate() - i);

      if (activityDate.getTime() === expectedDate.getTime() && recentActivity[i].questionsSolved > 0) {
        currentStreak++;
      } else {
        break;
      }
    }

    // Calculate total study time
    const totalMinutesStudied = recentActivity.reduce((sum, a) => sum + a.minutesStudied, 0);

    // Identify weak areas
    const weakAreas = topicProgress
      .filter(p => p.proficiency < 0.4)
      .map(p => ({
        topic: p.topic.name,
        category: p.topic.category,
        proficiency: Math.round(p.proficiency * 100),
        suggestion: `Practice more ${p.topic.name} problems to improve your proficiency.`,
      }))
      .slice(0, 5);

    // Calculate daily goal progress
    const todayActivity = recentActivity.find(a => {
      const d = new Date(a.date);
      d.setHours(0, 0, 0, 0);
      return d.getTime() === today.getTime();
    });
    const dailyGoalMinutes = profile?.dailyGoalMinutes || 120;
    const dailyGoalProgress = todayActivity
      ? Math.min(100, Math.round((todayActivity.minutesStudied / dailyGoalMinutes) * 100))
      : 0;

    // Format topic progress
    const formattedTopicProgress = topicProgress.map(p => ({
      id: p.topic.id,
      name: p.topic.name,
      slug: p.topic.slug,
      description: p.topic.description,
      category: p.topic.category,
      difficulty: p.topic.difficulty,
      icon: p.topic.icon,
      totalQuestions: p.topic.totalQuestions,
      solved: p.solvedEasy + p.solvedMedium + p.solvedHard,
      proficiency: Math.round(p.proficiency * 100),
    }));

    res.json({
      success: true,
      data: {
        totalQuestionsSolved: acceptedAttempts,
        totalQuestionsAttempted: totalAttempts,
        currentStreak,
        longestStreak: currentStreak, // Simplified; would need historical tracking
        totalMinutesStudied,
        placementReadiness: readiness || {
          overall: 0, dsa: 0, aptitude: 0, subjects: 0,
          resume: 0, interview: 0, projects: 0,
        },
        topicProgress: formattedTopicProgress,
        recentActivity: recentActivity.map(a => ({
          date: a.date.toISOString().split('T')[0],
          questionsAttempted: a.questionsAttempted,
          questionsSolved: a.questionsSolved,
          minutesStudied: a.minutesStudied,
          streak: a.streak,
        })),
        weakAreas,
        dailyGoalProgress,
      },
    });
  } catch (error) {
    console.error('Analytics overview error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch analytics' });
  }
});

// GET /api/analytics/heatmap - Activity heatmap data (last 365 days)
analyticsRouter.get('/heatmap', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

    const activities = await prisma.dailyActivity.findMany({
      where: {
        userId: req.userId!,
        date: { gte: oneYearAgo },
      },
      orderBy: { date: 'asc' },
    });

    const heatmapData = activities.map(a => ({
      date: a.date.toISOString().split('T')[0],
      count: a.questionsSolved,
    }));

    res.json({ success: true, data: heatmapData });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch heatmap data' });
  }
});
