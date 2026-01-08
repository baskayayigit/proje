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
import { SessionsService } from './sessions.service';
import { CreateSessionDto } from './dto/create-session.dto';
import { UpdateSessionDto } from './dto/update-session.dto';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';

@Controller('sessions')
@UseGuards(JwtAuthGuard, RolesGuard)
export class SessionsController {
  constructor(private readonly sessionsService: SessionsService) {}

  @Get()
  @Roles('ADMIN', 'COACH', 'ASSISTANT', 'CLIENT')
  findAll() {
    return this.sessionsService.findAll();
  }

  @Get(':id')
  @Roles('ADMIN', 'COACH', 'ASSISTANT', 'CLIENT')
  findOne(@Param('id') id: string) {
    return this.sessionsService.findOne(id);
  }

  @Post()
  @Roles('ADMIN', 'COACH', 'ASSISTANT', 'CLIENT')
  create(@Body() dto: CreateSessionDto, @Request() req: any) {
    return this.sessionsService.create(dto, req.user);
  }

  @Patch(':id')
  @Roles('ADMIN', 'COACH', 'ASSISTANT')
  update(@Param('id') id: string, @Body() dto: UpdateSessionDto) {
    return this.sessionsService.update(id, dto);
  }

  @Delete(':id')
  @Roles('ADMIN', 'COACH')
  remove(@Param('id') id: string) {
    return this.sessionsService.remove(id);
  }
}
