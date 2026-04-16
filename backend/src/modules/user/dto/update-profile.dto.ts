import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const UpdateProfileSchema = z.object({
  displayName: z.string().max(100).optional(),
  email: z.email().optional(),
  avatarUrl: z.url().optional(),
});

export class UpdateProfileDto extends createZodDto(UpdateProfileSchema) {}
