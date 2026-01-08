import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Client } from '../clients/client.entity';
import { Program } from '../programs/program.entity';
import { Tag } from '../tags/tag.entity';

@Entity('sessions')
export class Session {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'datetime' })
  scheduledAt: Date;

  @Column({ default: 'in-person' })
  mode: 'online' | 'in-person';

  @Column({ type: 'text', nullable: true })
  notes?: string;

  @ManyToOne(() => Client, (client) => client.sessions, { eager: true })
  client: Client;

  @ManyToOne(() => Program, (program) => program.sessions, {
    eager: true,
    nullable: true,
  })
  program?: Program;

  @ManyToMany(() => Tag, (tag) => tag.sessions, { eager: true })
  @JoinTable()
  tags: Tag[];
}
