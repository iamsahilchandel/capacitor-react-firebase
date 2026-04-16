import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/common/prisma/prisma.service';
import type { User } from '@/generated/prisma/client';

interface CreateUserData {
  uid: string;
  phoneNumber: string;
  displayName?: string;
}

interface UpdateUserData {
  displayName?: string;
  email?: string;
  avatarUrl?: string;
}

@Injectable()
export class UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  findByUid(uid: string): Promise<User | null> {
    return this.prisma.client.user.findUnique({ where: { uid } });
  }

  create(data: CreateUserData): Promise<User> {
    return this.prisma.client.user.create({ data });
  }

  update(uid: string, data: UpdateUserData): Promise<User> {
    return this.prisma.client.user.update({ where: { uid }, data });
  }
}
