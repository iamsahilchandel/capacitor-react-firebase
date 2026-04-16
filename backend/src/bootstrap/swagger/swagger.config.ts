import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

export function configureSwagger(app: INestApplication, serverPort: string): void {
  const config = new DocumentBuilder()
    .setTitle('Firebase Auth Backend API')
    .setDescription(
      'NestJS backend for phone-number OTP authentication via Firebase.\n\n' +
        'The frontend authenticates users through Firebase Client SDK (phone OTP), ' +
        'then sends the resulting Firebase ID Token to this backend for verification.\n\n' +
        '**Auth flow:**\n' +
        '1. Frontend gets a Firebase ID Token after successful OTP\n' +
        '2. Sends it as `Authorization: Bearer <idToken>`\n' +
        '3. Backend verifies via Firebase Admin SDK and upserts the user record',
    )
    .setVersion('1.0.0')
    .addTag('Auth', 'Token verification and session management')
    .addTag('User', 'User profile endpoints')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'Firebase ID Token',
        name: 'firebase-jwt',
        description: 'Paste your Firebase ID Token here',
        in: 'header',
      },
      'firebase-jwt',
    )
    .addServer(`http://localhost:${serverPort}`, 'Local')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('api', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });
}