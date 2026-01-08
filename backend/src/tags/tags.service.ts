import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tag } from './tag.entity';
import { CreateTagDto } from './dto/create-tag.dto';
import { UpdateTagDto } from './dto/update-tag.dto';

@Injectable()
export class TagsService {
  constructor(
    @InjectRepository(Tag)
    private readonly tagsRepository: Repository<Tag>,
  ) {}

  create(dto: CreateTagDto) {
    const tag = this.tagsRepository.create({ label: dto.label });
    return this.tagsRepository.save(tag);
  }

  findAll() {
    return this.tagsRepository.find();
  }

  async findOne(id: string) {
    const tag = await this.tagsRepository.findOne({ where: { id } });
    if (!tag) throw new NotFoundException('Tag not found');
    return tag;
  }

  async update(id: string, dto: UpdateTagDto) {
    const tag = await this.findOne(id);
    if (dto.label) tag.label = dto.label;
    return this.tagsRepository.save(tag);
  }

  async remove(id: string) {
    const tag = await this.findOne(id);
    await this.tagsRepository.remove(tag);
    return { deleted: true };
  }
}
