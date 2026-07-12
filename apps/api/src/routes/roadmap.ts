import { Router, Response } from 'express';
import { prisma } from '@placementgpt/database';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { aiService } from '../services/ai.service';

export const roadmapRouter = Router();

// GET /api/roadmap - Get user's roadmaps
roadmapRouter.get('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const roadmaps = await prisma.roadmap.findMany({
      where: { userId: req.userId },
      include: {
        steps: { orderBy: { order: 'asc' } },
      },
      orderBy: { createdAt: 'desc' },
    });

    const roadmapsWithStats = roadmaps.map(r => ({
      id: r.id,
      title: r.title,
      description: r.description,
      targetRole: r.targetRole,
      targetCompany: r.targetCompany,
      duration: r.duration,
      status: r.status,
      progress: r.steps.length > 0
        ? Math.round((r.steps.filter(s => s.isCompleted).length / r.steps.length) * 100)
        : 0,
      totalSteps: r.steps.length,
      completedSteps: r.steps.filter(s => s.isCompleted).length,
      createdAt: r.createdAt,
    }));

    res.json({ success: true, data: roadmapsWithStats });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch roadmaps' });
  }
});

// POST /api/roadmap/generate - AI-generate a personalized roadmap
roadmapRouter.post('/generate', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { targetCompany, targetRole, durationDays = 90 } = req.body;

    // Fetch user profile and progress
    const [profile, progress] = await Promise.all([
      prisma.userProfile.findUnique({ where: { userId: req.userId } }),
      prisma.userProgress.findMany({
        where: { userId: req.userId },
        include: { topic: true },
      }),
    ]);

    // Generate roadmap using AI
    const roadmapData = await aiService.generateRoadmap({
      targetCompany: targetCompany || 'general',
      targetRole: targetRole || 'Software Developer',
      durationDays,
      currentSkills: (() => { try { return JSON.parse(profile?.skills || '[]'); } catch { return []; } })(),
      yearOfStudy: profile?.yearOfStudy || 1,
      progress: progress.map(p => ({
        topic: p.topic.name,
        proficiency: p.proficiency,
      })),
    });

    // Save roadmap to database
    const roadmap = await prisma.roadmap.create({
      data: {
        userId: req.userId!,
        title: roadmapData.title,
        description: roadmapData.description,
        targetRole,
        targetCompany,
        duration: durationDays,
        aiGenerated: true,
        steps: {
          create: roadmapData.steps.map((step: any, index: number) => ({
            title: step.title,
            description: step.description,
            category: step.category || null,
            day: step.day,
            duration: step.duration || 60,
            order: index,
          })),
        },
      },
      include: { steps: { orderBy: { order: 'asc' } } },
    });

    res.status(201).json({ success: true, data: roadmap });
  } catch (error) {
    console.error('Roadmap generation error:', error);
    res.status(500).json({ success: false, error: 'Failed to generate roadmap' });
  }
});

// GET /api/roadmap/:id - Get roadmap detail
roadmapRouter.get('/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const roadmap = await prisma.roadmap.findFirst({
      where: { id: req.params.id as string, userId: req.userId },
      include: { steps: { orderBy: { order: 'asc' } } },
    });

    if (!roadmap) {
      res.status(404).json({ success: false, error: 'Roadmap not found' });
      return;
    }

    res.json({ success: true, data: roadmap });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch roadmap' });
  }
});

// PUT /api/roadmap/:id/step/:stepId - Mark step as complete
roadmapRouter.put('/:id/step/:stepId', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const step = await prisma.roadmapStep.update({
      where: { id: req.params.stepId as string },
      data: {
        isCompleted: true,
        completedAt: new Date(),
      },
    });

    // Update roadmap progress
    const allSteps = await prisma.roadmapStep.findMany({
      where: { roadmapId: req.params.id as string },
    });
    const completedCount = allSteps.filter(s => s.isCompleted).length;
    const progress = Math.round((completedCount / allSteps.length) * 100);

    await prisma.roadmap.update({
      where: { id: req.params.id as string },
      data: {
        progress,
        ...(progress === 100 && { status: 'COMPLETED' }),
      },
    });

    res.json({ success: true, data: step, progress });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to update step' });
  }
});
