import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Session } from './session.entity';
import { Client } from '../clients/client.entity';
import { Program } from '../programs/program.entity';
import { Tag } from '../tags/tag.entity';
import { CreateSessionDto } from './dto/create-session.dto';
import { UpdateSessionDto } from './dto/update-session.dto';

@Injectable()
export class SessionsService {
  constructor(
    @InjectRepository(Session)
    private readonly sessionsRepository: Repository<Session>,
    @InjectRepository(Client)
    private readonly clientsRepository: Repository<Client>,
    @InjectRepository(Program)
    private readonly programsRepository: Repository<Program>,
    @InjectRepository(Tag)
    private readonly tagsRepository: Repository<Tag>,
  ) {}

  async create(dto: CreateSessionDto, currentUser?: any) {
    let client: Client | null = null;
    if (dto.clientId) {
      client = await this.clientsRepository.findOne({
        where: { id: dto.clientId },
      });
      if (!client) throw new BadRequestException('Client not found');
    }

    // If no client provided and a logged-in user exists (e.g., CLIENT role), create/find a client profile by email
    if (!client && currentUser?.email) {
      client =
        (await this.clientsRepository.findOne({ where: { email: currentUser.email } })) ||
        (await this.clientsRepository.save(
          this.clientsRepository.create({
            fullName: currentUser.name || 'Danışan',
            email: currentUser.email,
            goals: 'Kullanıcı tarafından oluşturuldu',
            coach: null,
          }),
        ));
    }

    if (!client) throw new BadRequestException('Client not found');
    const program = dto.programId
      ? await this.programsRepository.findOne({ where: { id: dto.programId } })
      : undefined;
    const tags = dto.tagIds?.length
      ? await this.tagsRepository.findBy({ id: In(dto.tagIds) })
      : [];

    const session = this.sessionsRepository.create({
      scheduledAt: new Date(dto.scheduledAt),
      mode: dto.mode || 'in-person',
      notes: dto.notes,
      client,
      program,
      tags,
    });
    return this.sessionsRepository.save(session);
  }

  findAll() {
    return this.sessionsRepository.find({ relations: ['client', 'program', 'tags'] });
  }

  async findOne(id: string) {
    const session = await this.sessionsRepository.findOne({
      where: { id },
      relations: ['client', 'program', 'tags'],
    });
    if (!session) throw new NotFoundException('Session not found');
    return session;
  }

  async update(id: string, dto: UpdateSessionDto) {
    const session = await this.findOne(id);
    if (dto.clientId) {
      const client = await this.clientsRepository.findOne({ where: { id: dto.clientId } });
      if (!client) throw new BadRequestException('Client not found');
      session.client = client;
    }
    if (dto.programId) {
      const program = await this.programsRepository.findOne({ where: { id: dto.programId } });
      if (!program) throw new BadRequestException('Program not found');
      session.program = program;
    }
    if (dto.tagIds) {
      session.tags = await this.tagsRepository.findBy({ id: In(dto.tagIds) });
    }
    if (dto.mode) {
      session.mode = dto.mode;
    }
    if (dto.notes !== undefined) {
      session.notes = dto.notes;
    }
    if (dto.scheduledAt) {
      session.scheduledAt = new Date(dto.scheduledAt);
    }
    return this.sessionsRepository.save(session);
  }

  async remove(id: string) {
    const session = await this.findOne(id);
    await this.sessionsRepository.remove(session);
    return { deleted: true };
  }
}
