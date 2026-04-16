import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Patch,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { DecodedIdToken } from 'firebase-admin/auth';
import { CurrentUser } from '@/common/decorators/current-user.decorator';
import { FirebaseAuthGuard } from '@/common/guards/firebase-auth.guard';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UserService } from './user.service';

@ApiTags('User')
@ApiBearerAuth('firebase-jwt')
@Controller('user')
@UseGuards(FirebaseAuthGuard)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('profile')
  @ApiOperation({ summary: 'Get the authenticated user profile' })
  async getProfile(@CurrentUser() decoded: DecodedIdToken) {
    const user = await this.userService.getProfile(decoded.uid);

    return {
      success: true,
      data: {
        uid: user.uid,
        phoneNumber: user.phoneNumber,
        displayName: user.displayName,
        email: user.email,
        avatarUrl: user.avatarUrl,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    };
  }

  @Patch('profile')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update the authenticated user profile' })
  async updateProfile(
    @CurrentUser() decoded: DecodedIdToken,
    @Body() dto: UpdateProfileDto,
  ) {
    const user = await this.userService.updateProfile(decoded.uid, dto);

    return {
      success: true,
      data: {
        uid: user.uid,
        displayName: user.displayName,
        email: user.email,
        updatedAt: user.updatedAt,
      },
    };
  }
}
