import { IsEmail, IsEnum } from 'class-validator';
import { OrganizationRole } from '../../../generated/prisma/enums';

export class OrganizationMemberDto {
  @IsEmail()
  email: string;

  @IsEnum(OrganizationRole)
  role: OrganizationRole;
}
