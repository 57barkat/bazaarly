import express, { Application } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';

import routes from './routes';
import { logger } from './middleware/logger';
import { errorHandler } from './middleware/errorHandler';

const app: Application = express();

// 🔐 Security
app.use(
  helmet({
    referrerPolicy: { policy: 'no-referrer' },
  }),
);
app.use('/api/auth/me', (req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  res.setHeader('Surrogate-Control', 'no-store');
  next();
});
// 🌍 Enable CORS
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));

// 📝 Logger
app.use(morgan('dev'));

// 🥠 Parse cookies
app.use(cookieParser()); // 👈 must come before your routes

// 📦 JSON
app.use(express.json());

app.use(logger);

app.use('/api', routes);

app.use(errorHandler);

export default app;
