import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from './role.entity';

@Injectable()
export class RolesService implements OnModuleInit {
  constructor(
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
  ) {}

  async onModuleInit() {
    const defaults = ['ADMIN', 'COACH', 'ASSISTANT', 'CLIENT', 'GUEST'];
    for (const name of defaults) {
      const exists = await this.roleRepository.findOne({ where: { name } });
      if (!exists) {
        const role = this.roleRepository.create({ name });
        await this.roleRepository.save(role);
      }
    }
  }

  findAll(): Promise<Role[]> {
    return this.roleRepository.find();
  }

  findByName(name: string): Promise<Role | null> {
    return this.roleRepository.findOne({ where: { name } });
  }

  findById(id: number): Promise<Role | null> {
    return this.roleRepository.findOne({ where: { id } });
  }
}
