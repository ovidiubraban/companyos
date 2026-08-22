import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { OrganizationService } from './organization.service';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { type AuthenticatedUser } from '../auth/types/authenticated-user.type';
import { UpdateOrganizationDto } from './dto/update-organization.dto';
import { OrganizationMemberDto } from './dto/add-organization-member.dto';
import { UpdateOrganizationMemberRoleDto } from './dto/update-organization-member-role.dto';

@UseGuards(JwtAuthGuard)
@Controller('organizations')
export class OrganizationController {
  constructor(private readonly organizationService: OrganizationService) {}

  @Get(':id')
  async findOne(
    @Param('id') organizationId: string,
    @CurrentUser() requiredUser: AuthenticatedUser,
  ) {
    return await this.organizationService.findOrganizationByIdForUser(
      organizationId,
      requiredUser,
    );
  }

  @Get(':id/members')
  async findMembers(
    @Param('id') organizationId: string,
    @CurrentUser() requester: AuthenticatedUser,
  ) {
    return await this.organizationService.findMembersByOrganizationId(
      organizationId,
      requester,
    );
  }
  @Get()
  async findAll(@CurrentUser() requiredUser: AuthenticatedUser) {
    return await this.organizationService.findAllOrganizationsForUser(
      requiredUser,
    );
  }
  @Post()
  async create(
    @Body() createOrganizationDto: CreateOrganizationDto,
    @CurrentUser() requiredUser: AuthenticatedUser,
  ) {
    return await this.organizationService.create(
      createOrganizationDto,
      requiredUser,
    );
  }

  @Post(':id/members')
  async createOrganizationMember(
    @Param('id') organizationId: string,
    @Body() createOrganizationMemberDto: OrganizationMemberDto,
    @CurrentUser() requester: AuthenticatedUser,
  ) {
    return await this.organizationService.createOrganizationMember(
      organizationId,
      createOrganizationMemberDto,
      requester,
    );
  }

  @Patch(':id')
  async update(
    @Param('id') organizationId: string,
    @Body() updateOrganizationDto: UpdateOrganizationDto,
    @CurrentUser() requester: AuthenticatedUser,
  ) {
    return await this.organizationService.updateOrganizationById(
      organizationId,
      updateOrganizationDto,
      requester,
    );
  }

  @Patch(':id/members/:memberId')
  async updateMemberRole(
    @Param('id') organizationId: string,
    @Param('memberId') memberId: string,
    @Body() updateOrganizationMemberRoleDto: UpdateOrganizationMemberRoleDto,
    @CurrentUser() requester: AuthenticatedUser,
  ) {
    return await this.organizationService.updateMemberRole(
      organizationId,
      memberId,
      updateOrganizationMemberRoleDto,
      requester,
    );
  }

  @Delete(':id')
  async delete(
    @Param('id') organizationId: string,
    @CurrentUser() requester: AuthenticatedUser,
  ) {
    return await this.organizationService.deleteOrganizationById(
      organizationId,
      requester,
    );
  }

  @Delete(':id/members/:memberId')
  async deleteMember(
    @Param('id') organizationId: string,
    @Param('memberId') memberId: string,
    @CurrentUser() requester: AuthenticatedUser,
  ) {
    return await this.organizationService.deleteMemberById(
      organizationId,
      memberId,
      requester,
    );
  }
}
