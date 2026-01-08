import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SessionsService } from './sessions.service';
import { SessionsController } from './sessions.controller';
import { Session } from './session.entity';
import { Client } from '../clients/client.entity';
import { Program } from '../programs/program.entity';
import { Tag } from '../tags/tag.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Session, Client, Program, Tag])],
  providers: [SessionsService],
  controllers: [SessionsController],
})
export class SessionsModule {}
