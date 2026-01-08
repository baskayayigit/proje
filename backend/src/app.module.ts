import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { RolesModule } from './roles/roles.module';
import { ClientsModule } from './clients/clients.module';
import { ProgramsModule } from './programs/programs.module';
import { SessionsModule } from './sessions/sessions.module';
import { TagsModule } from './tags/tags.module';
import { User } from './users/user.entity';
import { Role } from './roles/role.entity';
import { Client } from './clients/client.entity';
import { Program } from './programs/program.entity';
import { Session } from './sessions/session.entity';
import { Tag } from './tags/tag.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: process.env.DATABASE_PATH || './data/db.sqlite',
      entities: [User, Role, Client, Program, Session, Tag],
      synchronize: true,
    }),
    AuthModule,
    UsersModule,
    RolesModule,
    ClientsModule,
    ProgramsModule,
    SessionsModule,
    TagsModule,
  ],
})
export class AppModule {}
