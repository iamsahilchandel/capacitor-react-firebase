import { Injectable, Logger } from '@nestjs/common';
import type { DecodedIdToken } from 'firebase-admin/auth';
import { FirebaseAdminService } from '@/firebase/firebase-admin.service';
import { UserRepository } from '@/modules/user/user.repository';
import type { User } from '../../generated/prisma/client';

export interface VerifyTokenResult {
  user: User;
  isNewUser: boolean;
}

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly firebaseAdmin: FirebaseAdminService,
    private readonly userRepository: UserRepository,
  ) {}

  async verifyAndUpsertUser(decoded: DecodedIdToken): Promise<VerifyTokenResult> {
    const { uid, phone_number } = decoded;

    this.logger.debug(`Looking up user uid=${uid}`);

    const existing = await this.userRepository.findByUid(uid);
    if (existing) {
      this.logger.debug(`Returning existing user uid=${uid}`);
      return { user: existing, isNewUser: false };
    }

    this.logger.log(`New user registering uid=${uid}`);
    const created = await this.userRepository.create({
      uid,
      phoneNumber: phone_number ?? '',
    });
    this.logger.log(`User registered uid=${uid} phoneNumber=${phone_number}`);

    return { user: created, isNewUser: true };
  }

  async revokeUserSessions(uid: string): Promise<void> {
    this.logger.log(`Revoking sessions uid=${uid}`);
    try {
      await this.firebaseAdmin.auth.revokeRefreshTokens(uid);
      this.logger.log(`Sessions revoked uid=${uid}`);
    } catch (err) {
      this.logger.error(`Failed to revoke sessions uid=${uid}`, (err as Error).stack);
      throw err;
    }
  }
}
