import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { createSlugFromName } from './organization.utils';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { AuthenticatedUser } from '../auth/types/authenticated-user.type';
import { OrganizationRole } from '../../generated/prisma/enums';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client';
import { toOrganizationResponse } from './organization.mapper';

@Injectable()
export class OrganizationService {
  constructor(private readonly prismaService: PrismaService) {}

  async findOrganizationByIdForUser(
    organizationId: string,
    requiredUser: AuthenticatedUser,
  ) {
    const organizationByIdForUser =
      await this.prismaService.organization.findFirst({
        where: {
          members: {
            some: {
              userId: requiredUser.userId,
            },
          },
          id: organizationId,
        },
      });
    if (!organizationByIdForUser) {
      throw new NotFoundException('Couldnt find organization');
    }
    return toOrganizationResponse(organizationByIdForUser);
  }

  async findAllOrganizationsForUser(requiredUser: AuthenticatedUser) {
    const allOrganizationsForUser = this.prismaService.organization.findMany({
      where: {
        members: {
          some: {
            userId: requiredUser.userId,
          },
        },
      },
    });

    return allOrganizationsForUser;
  }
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
            role: OrganizationRole.OWNER,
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
