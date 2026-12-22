import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module.js';
import { PostgresController } from './postgres.controller.js';
import { PostgresService } from './postgres.service.js';

@Module({
  imports: [PrismaModule],
  controllers: [PostgresController],
  providers: [PostgresService],
  exports: [PostgresService],
})
export class PostgresModule {}
