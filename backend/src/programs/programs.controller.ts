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
import { ProgramsService } from './programs.service';
import { CreateProgramDto } from './dto/create-program.dto';
import { UpdateProgramDto } from './dto/update-program.dto';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';

@Controller('programs')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ProgramsController {
  constructor(private readonly programsService: ProgramsService) {}

  @Get()
  @Roles('ADMIN', 'COACH', 'ASSISTANT')
  findAll() {
    return this.programsService.findAll();
  }

  @Get(':id')
  @Roles('ADMIN', 'COACH', 'ASSISTANT')
  findOne(@Param('id') id: string) {
    return this.programsService.findOne(id);
  }

  @Post()
  @Roles('ADMIN', 'COACH')
  create(@Body() dto: CreateProgramDto, @Request() req: any) {
    return this.programsService.create(dto, req.user?.id);
  }

  @Patch(':id')
  @Roles('ADMIN', 'COACH')
  update(@Param('id') id: string, @Body() dto: UpdateProgramDto) {
    return this.programsService.update(id, dto);
  }

  @Delete(':id')
  @Roles('ADMIN', 'COACH')
  remove(@Param('id') id: string) {
    return this.programsService.remove(id);
  }
}
