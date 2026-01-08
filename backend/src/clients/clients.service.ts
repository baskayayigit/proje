import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Client } from './client.entity';
import { UsersService } from '../users/users.service';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';

@Injectable()
export class ClientsService {
  constructor(
    @InjectRepository(Client)
    private readonly clientsRepository: Repository<Client>,
    private readonly usersService: UsersService,
  ) {}

  async create(dto: CreateClientDto, creatorId?: string) {
    const coachId = dto.coachId || creatorId;
    const coach = coachId ? await this.usersService.findById(coachId) : null;
    if (!coach) {
      throw new BadRequestException('Coach not found');
    }
    const client = this.clientsRepository.create({
      fullName: dto.fullName,
      email: dto.email,
      phone: dto.phone,
      goals: dto.goals,
      coach,
    });
    return this.clientsRepository.save(client);
  }

  findAll() {
    return this.clientsRepository.find({ relations: ['sessions'] });
  }

  async findOne(id: string) {
    const client = await this.clientsRepository.findOne({
      where: { id },
      relations: ['sessions'],
    });
    if (!client) {
      throw new NotFoundException('Client not found');
    }
    return client;
  }

  async update(id: string, dto: UpdateClientDto) {
    const client = await this.findOne(id);
    if (dto.fullName) client.fullName = dto.fullName;
    if (dto.email) client.email = dto.email;
    if (dto.phone) client.phone = dto.phone;
    if (dto.goals) client.goals = dto.goals;
    if (dto.coachId) {
      const coach = await this.usersService.findById(dto.coachId);
      if (!coach) throw new BadRequestException('Coach not found');
      client.coach = coach;
    }
    return this.clientsRepository.save(client);
  }

  async remove(id: string) {
    const client = await this.findOne(id);
    await this.clientsRepository.remove(client);
    return { deleted: true };
  }
}
