import { createApp } from './app.js';
import { config } from './config/environment.js';
import { logger } from './config/logger.js';

const app = createApp();

app.listen(config.port, () => {
  logger.info(`Enterprise ERP REST API Server running on port ${config.port} [${config.nodeEnv}]`);
});
