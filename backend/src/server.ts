import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';

import { authRouter } from './routes/auth';
import { productRouter } from './routes/products';
import { configurationRouter } from './routes/configurations';
import { cartRouter } from './routes/cart';
import { orderRouter } from './routes/orders';
import { adminRouter } from './routes/admin';

export function createServer() {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(',') || ['http://localhost:5173'], credentials: true }));
  app.use(compression());
  app.use(morgan('dev'));
  app.use(express.json({ limit: '2mb' }));
  app.use(cookieParser());

  const limiter = rateLimit({ windowMs: 60_000, limit: 120 });
  app.use(limiter);

  app.get('/api/health', (_req, res) => res.json({ ok: true }));

  app.use('/api/auth', authRouter);
  app.use('/api/products', productRouter);
  app.use('/api/configurations', configurationRouter);
  app.use('/api/cart', cartRouter);
  app.use('/api/orders', orderRouter);
  app.use('/api/admin', adminRouter);

  app.use((_req, res) => res.status(404).json({ error: 'Not Found' }));

  return app;
}


