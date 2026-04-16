import { Controller, HttpCode, HttpStatus, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { DecodedIdToken } from 'firebase-admin/auth';
import { CurrentUser } from '@/common/decorators/current-user.decorator';
import { FirebaseAuthGuard } from '@/common/guards/firebase-auth.guard';
import { AuthService } from './auth.service';

@ApiTags('Auth')
@ApiBearerAuth('firebase-jwt')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('verify-token')
  @UseGuards(FirebaseAuthGuard)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Verify a Firebase ID token and upsert the user record' })
  async verifyToken(@CurrentUser() decoded: DecodedIdToken) {
    const { user, isNewUser } = await this.authService.verifyAndUpsertUser(decoded);

    return {
      success: true,
      data: {
        uid: user.uid,
        phoneNumber: user.phoneNumber,
        displayName: user.displayName,
        role: user.role,
        createdAt: user.createdAt,
        isNewUser,
      },
    };
  }

  @Post('logout')
  @UseGuards(FirebaseAuthGuard)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Revoke all Firebase refresh tokens for the current user' })
  async logout(@CurrentUser() decoded: DecodedIdToken) {
    await this.authService.revokeUserSessions(decoded.uid);

    return {
      success: true,
      message: 'Successfully logged out.',
    };
  }
}
