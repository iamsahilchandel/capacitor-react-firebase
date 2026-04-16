import {
  CanActivate,
  ExecutionContext,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request } from 'express';
import type { DecodedIdToken } from 'firebase-admin/auth';
import { FirebaseAdminService } from '@/firebase/firebase-admin.service';

export interface AuthenticatedRequest extends Request {
  user: DecodedIdToken;
}

@Injectable()
export class FirebaseAuthGuard implements CanActivate {
  private readonly logger = new Logger(FirebaseAuthGuard.name);

  constructor(private readonly firebaseAdmin: FirebaseAdminService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const authHeader = request.headers.authorization;

    if (!authHeader?.startsWith('Bearer ')) {
      this.logger.warn(`TOKEN_MISSING — ${request.method} ${request.url}`);
      throw new UnauthorizedException({
        success: false,
        error: 'TOKEN_MISSING',
        message: 'No Authorization header provided.',
      });
    }

    const idToken = authHeader.slice(7);

    try {
      const decoded = await this.firebaseAdmin.auth.verifyIdToken(idToken);
      request.user = decoded;
      this.logger.debug(`Token verified uid=${decoded.uid}`);
      return true;
    } catch (err) {
      this.logger.warn(`INVALID_TOKEN — ${(err as Error).message} — ${request.method} ${request.url}`);
      throw new UnauthorizedException({
        success: false,
        error: 'INVALID_TOKEN',
        message: 'The provided authentication token is invalid or expired.',
      });
    }
  }
}
