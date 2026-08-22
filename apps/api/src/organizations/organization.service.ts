import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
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
import { UpdateOrganizationDto } from './dto/update-organization.dto';
import { toOrganizationMemberResponse } from './organization.member.mapper';
import { OrganizationMemberDto } from './dto/add-organization-member.dto';
import { UpdateOrganizationMemberRoleDto } from './dto/update-organization-member-role.dto';
import { OrganizationMember } from '../../generated/prisma/client';

@Injectable()
export class OrganizationService {
  constructor(private readonly prismaService: PrismaService) {}

  private async findMembershipOrThrow(
    userId: string,
    organizationId: string,
  ): Promise<OrganizationMember> {
    const member = await this.prismaService.organizationMember.findUnique({
      where: {
        userId_organizationId: {
          userId,
          organizationId,
        },
      },
    });

    if (!member) {
      throw new NotFoundException('Couldnt find member');
    }
    return member;
  }

  private ensureOwner(membership: OrganizationMember): void {
    if (membership.role !== OrganizationRole.OWNER) {
      throw new ForbiddenException('You are not the owner');
    }
  }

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
    const allOrganizationsForUser =
      await this.prismaService.organization.findMany({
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

  async findMembersByOrganizationId(
    organizationId: string,
    requester: AuthenticatedUser,
  ) {
    const member = await this.prismaService.organizationMember.findUnique({
      where: {
        userId_organizationId: {
          userId: requester.userId,
          organizationId: organizationId,
        },
      },
    });

    if (!member) {
      throw new NotFoundException('Organization not found');
    }

    const members = await this.prismaService.organizationMember.findMany({
      where: {
        organizationId: organizationId,
      },
      include: {
        user: true,
      },
    });

    return members.map((member) => toOrganizationMemberResponse(member));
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

  async createOrganizationMember(
    organizationId: string,
    organizationMemberDto: OrganizationMemberDto,
    requester: AuthenticatedUser,
  ) {
    const requesterMembership = await this.findMembershipOrThrow(
      requester.userId,
      organizationId,
    );

    if (
      !(
        requesterMembership.role === OrganizationRole.OWNER ||
        requesterMembership.role === OrganizationRole.ADMIN
      )
    ) {
      throw new NotFoundException('Couldnt find organization');
    }

    const memberByEmail = await this.prismaService.user.findUnique({
      where: {
        email: organizationMemberDto.email,
      },
    });

    if (!memberByEmail) {
      throw new NotFoundException('Couldnt find user');
    }

    const check = await this.prismaService.organizationMember.findUnique({
      where: {
        userId_organizationId: {
          userId: memberByEmail.id,
          organizationId: organizationId,
        },
      },
    });

    if (check) {
      throw new ConflictException('Member already exists');
    }

    const member = await this.prismaService.organizationMember.create({
      data: {
        userId: memberByEmail.id,
        organizationId: organizationId,
        role: organizationMemberDto.role,
      },
      include: {
        user: true,
      },
    });

    return toOrganizationMemberResponse(member);
  }

  async updateOrganizationById(
    organizationId: string,
    updateOrganizationDto: UpdateOrganizationDto,
    requester: AuthenticatedUser,
  ) {
    const member = await this.findMembershipOrThrow(
      requester.userId,
      organizationId,
    );

    if (
      !(
        member.role === OrganizationRole.ADMIN ||
        member.role === OrganizationRole.OWNER
      )
    ) {
      throw new ForbiddenException('Not Allowed');
    }
    if (!updateOrganizationDto.name) {
      throw new BadRequestException('There is no name');
    }

    try {
      const update = await this.prismaService.organization.update({
        where: {
          id: organizationId,
        },
        data: {
          name: updateOrganizationDto.name,
          slug: createSlugFromName(updateOrganizationDto.name),
        },
      });

      return toOrganizationResponse(update);
    } catch (exc) {
      if (
        exc instanceof PrismaClientKnownRequestError &&
        exc.code === 'P2002'
      ) {
        throw new ConflictException('Organization slug already exists');
      }
      throw exc;
    }
  }

  async updateMemberRole(
    organizationId: string,
    memberId: string,
    updateOrganizationMemberRoleDto: UpdateOrganizationMemberRoleDto,
    requester: AuthenticatedUser,
  ) {
    const requesterMembership = await this.findMembershipOrThrow(
      requester.userId,
      organizationId,
    );

    this.ensureOwner(requesterMembership);

    const organizationMember =
      await this.prismaService.organizationMember.findUnique({
        where: {
          id: memberId,
        },
      });

    if (!organizationMember) {
      throw new NotFoundException('Couldnt find member');
    }

    if (organizationMember.organizationId !== organizationId) {
      throw new NotFoundException('Couldnt find organization');
    }

    if (requesterMembership.id === organizationMember.id) {
      if (updateOrganizationMemberRoleDto.role !== OrganizationRole.OWNER) {
        const anotherOwner =
          await this.prismaService.organizationMember.findFirst({
            where: {
              organizationId: organizationId,
              role: OrganizationRole.OWNER,
              userId: {
                not: requester.userId,
              },
            },
          });

        if (!anotherOwner) {
          throw new ForbiddenException('Cannot change your role');
        }
      }
    }

    const updatedMember = await this.prismaService.organizationMember.update({
      where: {
        id: memberId,
      },
      data: {
        role: updateOrganizationMemberRoleDto.role,
      },
      include: {
        user: true,
      },
    });

    return toOrganizationMemberResponse(updatedMember);
  }

  async deleteOrganizationById(
    organizationId: string,
    requester: AuthenticatedUser,
  ) {
    const member = await this.findMembershipOrThrow(
      requester.userId,
      organizationId,
    );

    this.ensureOwner(member);

    return await this.prismaService.organization.delete({
      where: {
        id: organizationId,
      },
    });
  }

  async deleteMemberById(
    organizationId: string,
    memberId: string,
    requester: AuthenticatedUser,
  ) {
    const requesterMembership = await this.findMembershipOrThrow(
      requester.userId,
      organizationId,
    );

    this.ensureOwner(requesterMembership);

    const memberCheck = await this.prismaService.organizationMember.findFirst({
      where: {
        organizationId: organizationId,
        id: memberId,
      },
    });

    if (!memberCheck) {
      throw new NotFoundException('Couldnt find user');
    }

    if (memberCheck.userId === requester.userId) {
      const otherOwner = await this.prismaService.organizationMember.findFirst({
        where: {
          organizationId: organizationId,
          role: OrganizationRole.OWNER,
          id: {
            not: memberId,
          },
        },
      });

      if (!otherOwner) {
        throw new ForbiddenException(
          'Your are the only owner, so you cannot delete yourself',
        );
      }
    }

    const member = await this.prismaService.organizationMember.delete({
      where: {
        id: memberId,
      },
      include: {
        user: true,
      },
    });

    return toOrganizationMemberResponse(member);
  }
}
