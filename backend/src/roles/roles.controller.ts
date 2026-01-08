import { Controller, Get, UseGuards } from '@nestjs/common';
import { RolesService } from './roles.service';
import { Roles } from '../common/roles.decorator';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';

@Controller('roles')
@UseGuards(JwtAuthGuard, RolesGuard)
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Get()
  @Roles('ADMIN')
  findAll() {
    return this.rolesService.findAll();
  }
}
