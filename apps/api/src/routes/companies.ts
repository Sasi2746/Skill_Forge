import { Router, Request, Response } from 'express';
import { prisma } from '@placementgpt/database';

export const companiesRouter = Router();

// GET /api/companies - List all companies
companiesRouter.get('/', async (_req: Request, res: Response) => {
  try {
    const companies = await prisma.company.findMany({
      where: { isActive: true },
      orderBy: { name: 'asc' },
      select: {
        id: true, name: true, slug: true, logo: true,
        industry: true, difficulty: true, averagePackage: true,
        headquarters: true,
      },
    });

    res.json({ success: true, data: companies });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch companies' });
  }
});

// Helper to parse JSON strings from SQLite
function parseJson(val: any, fallback: any = null): any {
  if (typeof val === 'string') {
    try {
      return JSON.parse(val);
    } catch {
      return fallback;
    }
  }
  return val || fallback;
}

// GET /api/companies/:slug - Get company detail
companiesRouter.get('/:slug', async (req: Request, res: Response) => {
  try {
    const company = await prisma.company.findUnique({
      where: { slug: req.params.slug as string },
    });

    if (!company) {
      res.status(404).json({ success: false, error: 'Company not found' });
      return;
    }

    res.json({
      success: true,
      data: {
        ...company,
        hiringProcess: parseJson(company.hiringProcess, []),
        commonTopics: parseJson(company.commonTopics, []),
        eligibilityCriteria: parseJson(company.eligibilityCriteria, {}),
        tips: parseJson(company.tips, []),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch company' });
  }
});
