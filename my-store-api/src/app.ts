import express, { Application } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';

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

// 🌍 Enable CORS (customize origins later if needed)
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));

// 📝 HTTP request logging (to stdout)
app.use(morgan('dev'));

app.use(express.json());

app.use(logger);

app.use('/api', routes);

app.use(errorHandler);

export default app;
