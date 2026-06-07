import { SetMetadata } from '@nestjs/common';
import { type UserRole } from '../../../generated/prisma/client';

export const ROLES_KEY: string = 'roles';

export function Roles(...roles: UserRole[]) {
  return SetMetadata(ROLES_KEY, roles);
}
