import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Session } from '../sessions/session.entity';

@Entity('tags')
export class Tag {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  label: string;

  @ManyToMany(() => Session, (session) => session.tags)
  sessions: Session[];
}
