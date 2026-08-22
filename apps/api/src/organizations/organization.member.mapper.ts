import { OrganizationRole } from '../../generated/prisma/enums';

type OrganizationMemberResponseInput = {
  id: string;
  userId: string;
  organizationId: string;
  role: OrganizationRole;
  createdAt: Date;
  updatedAt: Date;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
  };
};

export function toOrganizationMemberResponse(
  memberInput: OrganizationMemberResponseInput,
) {
  return {
    id: memberInput.id,
    organizationId: memberInput.organizationId,
    role: memberInput.role,
    createdAt: memberInput.createdAt,
    updatedAt: memberInput.updatedAt,
    user: {
      id: memberInput.user.id,
      email: memberInput.user.email,
      firstName: memberInput.user.firstName,
      lastName: memberInput.user.lastName,
    },
  };
}
