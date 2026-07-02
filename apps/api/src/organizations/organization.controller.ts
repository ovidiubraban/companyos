import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { OrganizationService } from './organization.service';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { type AuthenticatedUser } from '../auth/types/authenticated-user.type';

@Controller('organizations')
export class OrganizationController {
  constructor(private readonly organizationService: OrganizationService) {}

  @UseGuards(JwtAuthGuard)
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
}
