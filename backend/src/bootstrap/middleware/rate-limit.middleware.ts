import { INestApplication } from '@nestjs/common';
import { rateLimit } from 'express-rate-limit';
import { ConfigService } from '@nestjs/config';

export function configureRateLimit(app: INestApplication) {
  const configService = app.get(ConfigService);
  const windowMs = Number(configService.get<string>('RATE_LIMIT_WINDOW_MS') || 15 * 60 * 1000); // 15 minutes
  const max = Number(configService.get<string>('RATE_LIMIT_MAX') || 100);

  app.use(
    rateLimit({
      windowMs,
      max,
      standardHeaders: true,
      legacyHeaders: false,
      message: {
        success: false,
        error: 'TOO_MANY_REQUESTS',
        message: 'Rate limit exceeded. Please try again later.',
      },
    }),
  );
}