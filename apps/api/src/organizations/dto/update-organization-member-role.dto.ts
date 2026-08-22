import { IsEnum } from 'class-validator';
import { OrganizationRole } from '../../../generated/prisma/enums';

export class UpdateOrganizationMemberRoleDto {
  @IsEnum(OrganizationRole)
  role: OrganizationRole;
}
