import { Router, Response } from 'express';
import { prisma } from '@placementgpt/database';
import { authMiddleware, AuthRequest } from '../middleware/auth';

export const usersRouter = Router();

// GET /api/users/profile
usersRouter.get('/profile', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const profile = await prisma.userProfile.findUnique({
      where: { userId: req.userId },
    });

    res.json({ success: true, data: profile });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch profile' });
  }
});

// PUT /api/users/profile
usersRouter.put('/profile', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const {
      college, branch, yearOfStudy, graduationYear, cgpa,
      targetCompanies, skills, preferredLanguage, bio,
      linkedinUrl, githubUrl, portfolioUrl, phoneNumber, location,
      dailyGoalMinutes, name,
    } = req.body;

    // Update user name if provided
    if (name) {
      await prisma.user.update({
        where: { id: req.userId },
        data: { name },
      });
    }

    const profile = await prisma.userProfile.upsert({
      where: { userId: req.userId },
      update: {
        ...(college !== undefined && { college }),
        ...(branch !== undefined && { branch }),
        ...(yearOfStudy !== undefined && { yearOfStudy }),
        ...(graduationYear !== undefined && { graduationYear }),
        ...(cgpa !== undefined && { cgpa }),
        ...(targetCompanies !== undefined && { targetCompanies: JSON.stringify(targetCompanies) }),
        ...(skills !== undefined && { skills: JSON.stringify(skills) }),
        ...(preferredLanguage !== undefined && { preferredLanguage }),
        ...(bio !== undefined && { bio }),
        ...(linkedinUrl !== undefined && { linkedinUrl }),
        ...(githubUrl !== undefined && { githubUrl }),
        ...(portfolioUrl !== undefined && { portfolioUrl }),
        ...(phoneNumber !== undefined && { phoneNumber }),
        ...(location !== undefined && { location }),
        ...(dailyGoalMinutes !== undefined && { dailyGoalMinutes }),
      },
      create: {
        userId: req.userId!,
        college, branch, yearOfStudy, graduationYear, cgpa,
        targetCompanies: JSON.stringify(targetCompanies || []),
        skills: JSON.stringify(skills || []),
        preferredLanguage, bio, linkedinUrl, githubUrl,
        portfolioUrl, phoneNumber, location, dailyGoalMinutes,
      },
    });

    res.json({ success: true, data: profile, message: 'Profile updated successfully' });
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({ success: false, error: 'Failed to update profile' });
  }
});
