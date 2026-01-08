import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../users/user.entity';
import { Session } from '../sessions/session.entity';

@Entity('programs')
export class Program {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'date', nullable: true })
  startDate?: string;

  @ManyToOne(() => User, (user) => user.programs, { eager: true })
  coach: User;

  @OneToMany(() => Session, (session) => session.program)
  sessions: Session[];
}
