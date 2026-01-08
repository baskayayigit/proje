import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { ClientsService } from './clients.service';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';

@Controller('clients')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ClientsController {
  constructor(private readonly clientsService: ClientsService) {}

  @Get()
  @Roles('ADMIN', 'COACH', 'ASSISTANT')
  findAll() {
    return this.clientsService.findAll();
  }

  @Get(':id')
  @Roles('ADMIN', 'COACH', 'ASSISTANT')
  findOne(@Param('id') id: string) {
    return this.clientsService.findOne(id);
  }

  @Post()
  @Roles('ADMIN', 'COACH', 'ASSISTANT')
  create(@Body() dto: CreateClientDto, @Request() req: any) {
    return this.clientsService.create(dto, req.user?.id);
  }

  @Patch(':id')
  @Roles('ADMIN', 'COACH', 'ASSISTANT')
  update(@Param('id') id: string, @Body() dto: UpdateClientDto) {
    return this.clientsService.update(id, dto);
  }

  @Delete(':id')
  @Roles('ADMIN', 'COACH')
  remove(@Param('id') id: string) {
    return this.clientsService.remove(id);
  }
}
