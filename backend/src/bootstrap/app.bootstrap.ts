import { NestFactory } from '@nestjs/core';
import { Logger, VersioningType } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppModule } from '@/app.module';
import {
  configureHelmet,
  configureCompression,
  configureCors,
  configureRateLimit,
} from '@/bootstrap/middleware';
import { configureSwagger } from '@/bootstrap/swagger/swagger.config';

export async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Bootstrap');

  const configService = app.get(ConfigService);

  const NODE_ENV = configService.get<string>('NODE_ENV');
  const SERVER_PORT = configService.get<string>('PORT') || '4000';

  logger.log(`Starting application in ${NODE_ENV || 'development'} mode...`);

  app.setGlobalPrefix('api');
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  configureHelmet(app);
  configureCompression(app);
  configureCors(app);
  configureRateLimit(app);

  configureSwagger(app, SERVER_PORT);

  await app.listen(SERVER_PORT);

  logger.log(`Application is running on: http://localhost:${SERVER_PORT}`);
  logger.log(`Swagger UI available at: http://localhost:${SERVER_PORT}/api`);
  logger.log(`API v1 endpoints at: http://localhost:${SERVER_PORT}/api/v1`);
}
