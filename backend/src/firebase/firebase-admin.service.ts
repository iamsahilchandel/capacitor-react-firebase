import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as admin from 'firebase-admin';
import { readFileSync, existsSync } from 'fs';
import { resolve } from 'path';

@Injectable()
export class FirebaseAdminService implements OnModuleInit {
  private readonly logger = new Logger(FirebaseAdminService.name);
  private _app!: admin.app.App;

  constructor(private readonly config: ConfigService) {}

  onModuleInit(): void {
    if (admin.apps.length > 0) {
      this._app = admin.apps[0]!;
      return;
    }

    const serviceAccountPath = this.config.getOrThrow<string>(
      'FIREBASE_SERVICE_ACCOUNT_PATH',
    );
    const resolvedPath = resolve(serviceAccountPath);

    if (!existsSync(resolvedPath)) {
      throw new Error(
        `Firebase service account file not found at: ${resolvedPath}. ` +
          `Download it from: Firebase Console → Project Settings → Service Accounts → Generate New Private Key`,
      );
    }

    const serviceAccount = JSON.parse(readFileSync(resolvedPath, 'utf-8'));

    this._app = admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });

    this.logger.log('Firebase Admin SDK initialized');
  }

  get auth(): admin.auth.Auth {
    return this._app.auth();
  }
}
