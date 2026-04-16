import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import type { Response } from 'express';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const body = exception.getResponse();

      // If the exception body already has our error shape, pass it through
      if (
        typeof body === 'object' &&
        body !== null &&
        'error' in body
      ) {
        response.status(status).json(body);
        return;
      }

      response.status(status).json({
        success: false,
        error: this.httpStatusToCode(status),
        message: exception.message,
      });
      return;
    }

    this.logger.error('Unhandled exception', exception);
    response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      success: false,
      error: 'INTERNAL_ERROR',
      message: 'An unexpected error occurred.',
    });
  }

  private httpStatusToCode(status: number): string {
    const map: Record<number, string> = {
      400: 'VALIDATION_ERROR',
      401: 'INVALID_TOKEN',
      403: 'FORBIDDEN',
      404: 'USER_NOT_FOUND',
      500: 'INTERNAL_ERROR',
    };
    return map[status] ?? 'INTERNAL_ERROR';
  }
}
