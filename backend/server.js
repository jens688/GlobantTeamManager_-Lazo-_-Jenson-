
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import xss from 'xss-clean';

import { sequelize } from './src/models/index.js';
import './src/models/associations.js';
import authRoutes from './src/routes/auth.js';
import projectRoutes from './src/routes/projects.js';
import teamRoutes from './src/routes/team.js';
import mlRoutes from './src/routes/ml.js';

const app = express();

// Security & parsing
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') || '*' }));
app.use(express.json({ limit: '1mb' }));
app.use(xss());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 300 }));

app.get('/api/health', (req, res) => res.json({ ok: true, service: 'backend' }));

app.use('/api', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/team', teamRoutes);
app.use('/api/ml', mlRoutes); // opcional

const PORT = process.env.PORT || 4000;

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync(); // crea tablas si no existen
    // seed admin si no existe
    const { default: seed } = await import('./src/seed/seed.js');
    await seed();
    app.listen(PORT, () => console.log(`Backend running on :${PORT}`));
  } catch (err) {
    console.error('DB error:', err);
    process.exit(1);
  }
})();
