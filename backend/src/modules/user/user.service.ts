import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import type { User } from '../../generated/prisma/client';
import { UserRepository } from './user.repository';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);

  constructor(private readonly userRepository: UserRepository) {}

  async getProfile(uid: string): Promise<User> {
    this.logger.debug(`Fetching profile uid=${uid}`);

    const user = await this.userRepository.findByUid(uid);

    if (!user) {
      this.logger.warn(`USER_NOT_FOUND uid=${uid}`);
      throw new NotFoundException({
        success: false,
        error: 'USER_NOT_FOUND',
        message: 'No user record found in the database.',
      });
    }

    return user;
  }

  async updateProfile(uid: string, dto: UpdateProfileDto): Promise<User> {
    this.logger.debug(`Updating profile uid=${uid} fields=[${Object.keys(dto).join(', ')}]`);

    await this.getProfile(uid);
    const updated = await this.userRepository.update(uid, dto);

    this.logger.log(`Profile updated uid=${uid}`);
    return updated;
  }
}
