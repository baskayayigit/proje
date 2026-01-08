import {
  BadRequestException,
  Injectable,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { RolesService } from '../roles/roles.service';

@Injectable()
export class UsersService implements OnModuleInit {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    private readonly rolesService: RolesService,
  ) {}

  async onModuleInit() {
    const adminEmail = 'altinixir@gmail.com';
    const existing = await this.usersRepository.findOne({
      where: { email: adminEmail },
    });
    const adminRole = await this.rolesService.findByName('ADMIN');
    if (!existing && adminRole) {
      const hashed = await bcrypt.hash('Polis123...', 10);
      const adminUser = this.usersRepository.create({
        name: 'Admin',
        email: adminEmail,
        password: hashed,
        role: adminRole,
      });
      await this.usersRepository.save(adminUser);
    }
  }

  async create(dto: CreateUserDto): Promise<User> {
    const existing = await this.usersRepository.findOne({
      where: { email: dto.email },
    });
    if (existing) {
      throw new BadRequestException('Email is already in use');
    }
    const role = dto.roleId
      ? await this.rolesService.findById(dto.roleId)
      : await this.rolesService.findByName('COACH');
    if (!role) {
      throw new BadRequestException('Role not found');
    }
    const hashed = await bcrypt.hash(dto.password, 10);
    const user = this.usersRepository.create({
      name: dto.name,
      email: dto.email,
      password: hashed,
      role,
    });
    return this.usersRepository.save(user);
  }

  findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }

  findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { email } });
  }

  findById(id: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { id } });
  }

  async update(id: string, dto: UpdateUserDto): Promise<User> {
    const user = await this.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    if (dto.email && dto.email !== user.email) {
      const exists = await this.findByEmail(dto.email);
      if (exists) {
        throw new BadRequestException('Email is already in use');
      }
      user.email = dto.email;
    }
    if (dto.name) {
      user.name = dto.name;
    }
    if (dto.password) {
      user.password = await bcrypt.hash(dto.password, 10);
    }
    if (dto.roleId) {
      const role = await this.rolesService.findById(dto.roleId);
      if (!role) {
        throw new BadRequestException('Role not found');
      }
      user.role = role;
    }
    return this.usersRepository.save(user);
  }

  async remove(id: string) {
    const user = await this.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    await this.usersRepository.remove(user);
    return { deleted: true };
  }
}
