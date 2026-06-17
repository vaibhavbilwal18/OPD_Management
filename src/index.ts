import 'dotenv/config';
import { createApp } from './app';
import { env } from './config/env';
import { connectDatabase, disconnectDatabase } from './infrastructure/database/prisma.client';
import { logger } from './infrastructure/logger/logger';
import fs from 'fs';

async function bootstrap(): Promise<void> {
  // Ensure upload directories exist
  if (!fs.existsSync(env.PDF_STORAGE_PATH)) {
    fs.mkdirSync(env.PDF_STORAGE_PATH, { recursive: true });
  }

  await connectDatabase();

  const app = createApp();
  const server = app.listen(env.PORT, () => {
    logger.info(`🚀 OPD Backend running on http://localhost:${env.PORT}`);
    logger.info(`   ENV: ${env.NODE_ENV}`);
  });

  const shutdown = async (signal: string) => {
    logger.info(`${signal} received — graceful shutdown`);
    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('unhandledRejection', (reason) => {
    logger.error('Unhandled Rejection:', reason);
  });
  process.on('uncaughtException', (error) => {
    logger.error('Uncaught Exception:', error);
    process.exit(1);
  });
}

bootstrap().catch((err) => {
  logger.error('Failed to start server:', err);
  process.exit(1);
});
