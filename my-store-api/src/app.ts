import express, { Application } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';

import routes from './routes';
import { logger } from './middleware/logger';
import { errorHandler } from './middleware/errorHandler';

const app: Application = express();

// 🔐 Security
app.use(helmet());

// 🌍 Enable CORS (customize origins later if needed)
app.use(cors());

// 📝 HTTP request logging (to stdout)
app.use(morgan('dev'));

// 📦 Parse JSON
app.use(express.json());

// 📌 Custom logger middleware (our own)
app.use(logger);

// 🚏 Routes
app.use('/api', routes);

// ⚠️ Global error handler
app.use(errorHandler);

export default app;
