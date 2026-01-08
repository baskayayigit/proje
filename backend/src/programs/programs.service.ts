import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Program } from './program.entity';
import { CreateProgramDto } from './dto/create-program.dto';
import { UpdateProgramDto } from './dto/update-program.dto';
import { UsersService } from '../users/users.service';

@Injectable()
export class ProgramsService {
  constructor(
    @InjectRepository(Program)
    private readonly programsRepository: Repository<Program>,
    private readonly usersService: UsersService,
  ) {}

  async create(dto: CreateProgramDto, creatorId?: string) {
    const coachId = dto.coachId || creatorId;
    const coach = coachId ? await this.usersService.findById(coachId) : null;
    if (!coach) throw new BadRequestException('Coach not found');
    const program = this.programsRepository.create({
      title: dto.title,
      description: dto.description,
      startDate: dto.startDate,
      coach,
    });
    return this.programsRepository.save(program);
  }

  findAll() {
    return this.programsRepository.find({ relations: ['sessions'] });
  }

  async findOne(id: string) {
    const program = await this.programsRepository.findOne({
      where: { id },
      relations: ['sessions'],
    });
    if (!program) throw new NotFoundException('Program not found');
    return program;
  }

  async update(id: string, dto: UpdateProgramDto) {
    const program = await this.findOne(id);
    if (dto.title) program.title = dto.title;
    if (dto.description) program.description = dto.description;
    if (dto.startDate) program.startDate = dto.startDate;
    if (dto.coachId) {
      const coach = await this.usersService.findById(dto.coachId);
      if (!coach) throw new BadRequestException('Coach not found');
      program.coach = coach;
    }
    return this.programsRepository.save(program);
  }

  async remove(id: string) {
    const program = await this.findOne(id);
    await this.programsRepository.remove(program);
    return { deleted: true };
  }
}
