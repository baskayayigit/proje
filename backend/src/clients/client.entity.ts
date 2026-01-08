import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../users/user.entity';
import { Session } from '../sessions/session.entity';

@Entity('clients')
export class Client {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  fullName: string;

  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  phone?: string;

  @Column({ type: 'text', nullable: true })
  goals?: string;

  @ManyToOne(() => User, (user) => user.clients, { eager: true, nullable: true })
  coach?: User | null;

  @OneToMany(() => Session, (session) => session.client, { cascade: true })
  sessions: Session[];
}
