import express, { Express } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import apiRoutes from './routes/api.routes.js';
import { errorHandler } from './middlewares/error.middleware.js';
import { config } from './config/environment.js';

export const createApp = (): Express => {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: config.corsOrigin, credentials: true }));
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Health Check Endpoint
  app.get('/health', (req, res) => {
    res.status(200).json({
      status: 'UP',
      timestamp: new Date().toISOString(),
      service: 'Enterprise ERP System Backend API'
    });
  });

  // Mount V1 API Routes
  app.use('/api/v1', apiRoutes);

  // Global Error Handler
  app.use(errorHandler);

  return app;
};
