import { Router, Request, Response } from 'express';
import { prisma } from '@placementgpt/database';
import { authMiddleware, AuthRequest } from '../middleware/auth';

// Helper to parse JSON string arrays (SQLite stores arrays as JSON strings)
function parseJsonArray(val: any): string[] {
  if (Array.isArray(val)) return val;
  if (typeof val === 'string') { try { return JSON.parse(val); } catch { return []; } }
  return [];
}

export const dsaRouter = Router();

// GET /api/dsa/topics - List all topics with user progress
dsaRouter.get('/topics', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { category } = req.query;

    const where: any = { isActive: true };
    if (category) where.category = category;

    const topics = await prisma.topic.findMany({
      where,
      orderBy: { order: 'asc' },
    });

    // Get user progress for each topic
    const progress = await prisma.userProgress.findMany({
      where: { userId: req.userId },
    });

    const progressMap = new Map(progress.map(p => [p.topicId, p]));

    const topicsWithProgress = topics.map(topic => {
      const userProgress = progressMap.get(topic.id);
      return {
        id: topic.id,
        name: topic.name,
        slug: topic.slug,
        description: topic.description,
        category: topic.category,
        difficulty: topic.difficulty,
        icon: topic.icon,
        totalQuestions: topic.totalQuestions,
        solved: userProgress
          ? userProgress.solvedEasy + userProgress.solvedMedium + userProgress.solvedHard
          : 0,
        proficiency: userProgress?.proficiency || 0,
      };
    });

    res.json({ success: true, data: topicsWithProgress });
  } catch (error) {
    console.error('Fetch topics error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch topics' });
  }
});

// GET /api/dsa/questions - List questions with filters
dsaRouter.get('/questions', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { topicSlug, difficulty, type, company, page = '1', limit = '20' } = req.query;

    const where: any = { isActive: true };

    if (topicSlug) {
      const topic = await prisma.topic.findUnique({ where: { slug: topicSlug as string } });
      if (topic) where.topicId = topic.id;
    }
    if (difficulty) where.difficulty = difficulty;
    if (type) where.type = type;
    if (company) where.companyTags = { contains: company as string };

    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);

    const [questionsRaw, total] = await Promise.all([
      prisma.question.findMany({
        where,
        orderBy: { order: 'asc' },
        skip: (pageNum - 1) * limitNum,
        take: limitNum,
        select: {
          id: true, title: true, slug: true, difficulty: true,
          type: true, companyTags: true, acceptance: true,
          totalSubmissions: true, totalAccepted: true,
        },
      }),
      prisma.question.count({ where }),
    ]);

    // Parse JSON string fields
    const questions = questionsRaw.map(q => ({
      ...q,
      companyTags: parseJsonArray(q.companyTags),
    }));

    // Get user attempt status for each question
    const attemptedQuestionIds = await prisma.questionAttempt.findMany({
      where: {
        userId: req.userId,
        questionId: { in: questions.map(q => q.id) },
      },
      select: { questionId: true, status: true },
    });

    const attemptMap = new Map<string, string>();
    for (const attempt of attemptedQuestionIds) {
      const current = attemptMap.get(attempt.questionId);
      if (attempt.status === 'ACCEPTED') {
        attemptMap.set(attempt.questionId, 'SOLVED');
      } else if (!current || current !== 'SOLVED') {
        attemptMap.set(attempt.questionId, 'ATTEMPTED');
      }
    }

    const questionsWithStatus = questions.map(q => ({
      ...q,
      status: attemptMap.get(q.id) || 'UNSOLVED',
    }));

    res.json({
      success: true,
      data: questionsWithStatus,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    console.error('Fetch questions error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch questions' });
  }
});

// GET /api/dsa/questions/:slug - Get question detail
dsaRouter.get('/questions/:slug', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const question = await prisma.question.findUnique({
      where: { slug: req.params.slug as string },
      include: { topic: { select: { name: true, slug: true, category: true } } },
    });

    if (!question) {
      res.status(404).json({ success: false, error: 'Question not found' });
      return;
    }

    // Get user's previous attempts
    const attempts = await prisma.questionAttempt.findMany({
      where: { userId: req.userId, questionId: question.id },
      orderBy: { createdAt: 'desc' },
      take: 5,
    });

    res.json({
      success: true,
      data: {
        ...question,
        companyTags: parseJsonArray(question.companyTags),
        hints: parseJsonArray(question.hints),
        options: parseJsonArray(question.options),
        topicName: question.topic.name,
        topicSlug: question.topic.slug,
        topicCategory: question.topic.category,
        previousAttempts: attempts,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch question' });
  }
});

// POST /api/dsa/submit - Submit a question attempt
dsaRouter.post('/submit', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { questionId, code, language, selectedOption, answer, timeTaken } = req.body;

    if (!questionId) {
      res.status(400).json({ success: false, error: 'Question ID is required' });
      return;
    }

    const question = await prisma.question.findUnique({ where: { id: questionId } });
    if (!question) {
      res.status(404).json({ success: false, error: 'Question not found' });
      return;
    }

    let status: 'ACCEPTED' | 'WRONG_ANSWER' | 'ATTEMPTED' = 'ATTEMPTED';
    let score = 0;

    // For MCQ questions, check answer immediately
    if (question.type === 'MCQ' && selectedOption !== undefined) {
      if (selectedOption === question.correctOption) {
        status = 'ACCEPTED';
        score = 100;
      } else {
        status = 'WRONG_ANSWER';
        score = 0;
      }
    }

    // For coding questions - simplified evaluation
    if (question.type === 'CODING' && code) {
      // In production, this would run against a code execution engine
      status = 'ATTEMPTED';
      score = 50; // Placeholder
    }

    // Create attempt
    const attempt = await prisma.questionAttempt.create({
      data: {
        userId: req.userId!,
        questionId,
        code,
        language,
        status,
        score,
        selectedOption,
        answer,
        timeTaken,
      },
    });

    // Update question stats
    await prisma.question.update({
      where: { id: questionId },
      data: {
        totalSubmissions: { increment: 1 },
        ...(status === 'ACCEPTED' && { totalAccepted: { increment: 1 } }),
      },
    });

    // Update user progress
    const topic = await prisma.topic.findFirst({
      where: { questions: { some: { id: questionId } } },
    });

    if (topic && status === 'ACCEPTED') {
      const difficultyField =
        question.difficulty === 'EASY' ? 'solvedEasy' :
        question.difficulty === 'MEDIUM' ? 'solvedMedium' : 'solvedHard';

      await prisma.userProgress.upsert({
        where: { userId_topicId: { userId: req.userId!, topicId: topic.id } },
        update: {
          totalAttempts: { increment: 1 },
          [difficultyField]: { increment: 1 },
          lastPracticedAt: new Date(),
        },
        create: {
          userId: req.userId!,
          topicId: topic.id,
          totalAttempts: 1,
          [difficultyField]: 1,
          lastPracticedAt: new Date(),
        },
      });
    }

    // Update daily activity
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    await prisma.dailyActivity.upsert({
      where: { userId_date: { userId: req.userId!, date: today } },
      update: {
        questionsAttempted: { increment: 1 },
        ...(status === 'ACCEPTED' && { questionsSolved: { increment: 1 } }),
      },
      create: {
        userId: req.userId!,
        date: today,
        questionsAttempted: 1,
        questionsSolved: status === 'ACCEPTED' ? 1 : 0,
      },
    });

    res.json({
      success: true,
      data: {
        attempt,
        isCorrect: status === 'ACCEPTED',
        explanation: question.type === 'MCQ' ? question.explanation : null,
        solution: status === 'ACCEPTED' ? question.solution : null,
      },
    });
  } catch (error) {
    console.error('Submit error:', error);
    res.status(500).json({ success: false, error: 'Submission failed' });
  }
});
