import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { createSlugFromName } from './organization.utils';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { AuthenticatedUser } from '../auth/types/authenticated-user.type';
import { OrganizationRole } from '../../generated/prisma/enums';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client';

@Injectable()
export class OrganizationService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(
    createOrganizationDto: CreateOrganizationDto,
    requiredUser: AuthenticatedUser,
  ) {
    const slug = createSlugFromName(createOrganizationDto.name);

    try {
      const organization = await this.prismaService.$transaction(async (tx) => {
        const createOrganization = await tx.organization.create({
          data: {
            name: createOrganizationDto.name,
            slug: slug,
          },
        });

        await tx.organizationMember.create({
          data: {
            userId: requiredUser.userId,
            organizationId: createOrganization.id,
            role: OrganizationRole.MEMBER,
          },
        });

        return createOrganization;
      });

      return organization;
    } catch (exception) {
      if (
        exception instanceof PrismaClientKnownRequestError &&
        exception.code == 'P2002'
      ) {
        throw new ConflictException('Organization slug already exists');
      }
      throw exception;
    }
  }
}
