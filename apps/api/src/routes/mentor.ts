import { Router, Response } from 'express';
import { prisma } from '@placementgpt/database';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { aiService } from '../services/ai.service';

export const mentorRouter = Router();

// POST /api/mentor/chat - Send message to AI mentor
mentorRouter.post('/chat', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { message, sessionId, context } = req.body;

    if (!message) {
      res.status(400).json({ success: false, error: 'Message is required' });
      return;
    }

    // Get or create chat session
    let session;
    if (sessionId) {
      session = await prisma.chatSession.findFirst({
        where: { id: sessionId, userId: req.userId },
        include: { messages: { orderBy: { createdAt: 'asc' }, take: 20 } },
      });
    }

    if (!session) {
      session = await prisma.chatSession.create({
        data: {
          userId: req.userId!,
          title: message.substring(0, 50),
          context: context || 'general',
        },
        include: { messages: true },
      });
    }

    // Save user message
    await prisma.chatMessage.create({
      data: {
        sessionId: session.id,
        role: 'USER',
        content: message,
      },
    });

    // Get user context for personalized responses
    const [profile, progress] = await Promise.all([
      prisma.userProfile.findUnique({ where: { userId: req.userId } }),
      prisma.userProgress.findMany({
        where: { userId: req.userId },
        include: { topic: true },
        take: 10,
      }),
    ]);

    // Build context for AI
    const userContext = {
      name: profile?.college ? `Student at ${profile.college}` : 'Student',
      skills: (() => { try { return JSON.parse(profile?.skills || '[]'); } catch { return []; } })(),
      targetCompanies: (() => { try { return JSON.parse(profile?.targetCompanies || '[]'); } catch { return []; } })(),
      progress: progress.map(p => ({
        topic: p.topic.name,
        solved: p.solvedEasy + p.solvedMedium + p.solvedHard,
        proficiency: Math.round(p.proficiency * 100),
      })),
    };

    // Build conversation history
    const conversationHistory = session.messages.map(m => ({
      role: m.role.toLowerCase() as 'user' | 'assistant',
      content: m.content,
    }));

    // Get AI response
    const aiResponse = await aiService.mentorChat(message, userContext, conversationHistory);

    // Save AI response
    const savedResponse = await prisma.chatMessage.create({
      data: {
        sessionId: session.id,
        role: 'ASSISTANT',
        content: aiResponse,
      },
    });

    res.json({
      success: true,
      data: {
        sessionId: session.id,
        message: {
          id: savedResponse.id,
          role: 'assistant',
          content: aiResponse,
          createdAt: savedResponse.createdAt,
        },
      },
    });
  } catch (error) {
    console.error('Mentor chat error:', error);
    res.status(500).json({ success: false, error: 'Failed to get AI response' });
  }
});

// GET /api/mentor/sessions - Get chat sessions
mentorRouter.get('/sessions', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const sessions = await prisma.chatSession.findMany({
      where: { userId: req.userId },
      orderBy: { updatedAt: 'desc' },
      take: 20,
      include: {
        messages: { orderBy: { createdAt: 'desc' }, take: 1 },
      },
    });

    res.json({
      success: true,
      data: sessions.map(s => ({
        id: s.id,
        title: s.title,
        lastMessage: s.messages[0]?.content.substring(0, 100) || '',
        updatedAt: s.updatedAt,
      })),
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch sessions' });
  }
});

// GET /api/mentor/sessions/:id - Get session messages
mentorRouter.get('/sessions/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const session = await prisma.chatSession.findFirst({
      where: { id: req.params.id as string, userId: req.userId },
      include: {
        messages: { orderBy: { createdAt: 'asc' } },
      },
    });

    if (!session) {
      res.status(404).json({ success: false, error: 'Session not found' });
      return;
    }

    res.json({
      success: true,
      data: {
        id: session.id,
        title: session.title,
        messages: session.messages.map(m => ({
          id: m.id,
          role: m.role.toLowerCase(),
          content: m.content,
          createdAt: m.createdAt,
        })),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch session' });
  }
});
