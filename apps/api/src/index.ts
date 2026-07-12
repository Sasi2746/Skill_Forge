import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { authRouter } from './routes/auth';
import { usersRouter } from './routes/users';
import { dsaRouter } from './routes/dsa';
import { roadmapRouter } from './routes/roadmap';
import { analyticsRouter } from './routes/analytics';
import { mentorRouter } from './routes/mentor';
import { companiesRouter } from './routes/companies';
import { errorHandler } from './middleware/errorHandler';

const app = express();
const PORT = process.env.API_PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.NEXTAUTH_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(morgan('dev'));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api/auth', limiter);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    message: 'PlacementGPT API is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  });
});

// Routes
app.use('/api/auth', authRouter);
app.use('/api/users', usersRouter);
app.use('/api/dsa', dsaRouter);
app.use('/api/roadmap', roadmapRouter);
app.use('/api/analytics', analyticsRouter);
app.use('/api/mentor', mentorRouter);
app.use('/api/companies', companiesRouter);

// Error handling
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 PlacementGPT API Server`);
  console.log(`   Running on: http://localhost:${PORT}`);
  console.log(`   Health:     http://localhost:${PORT}/api/health`);
  console.log(`   Mode:       ${process.env.NODE_ENV || 'development'}\n`);
});

export default app;
