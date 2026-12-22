import { Module } from '@nestjs/common';
import { TerminusModule } from '@nestjs/terminus';
import { PostgresModule } from '../postgres/postgres.module.js';
import { HealthController } from './health.controller.js';
import { PostgresHealthIndicator } from './postgres.health.js';

@Module({
  imports: [TerminusModule, PostgresModule],
  controllers: [HealthController],
  providers: [PostgresHealthIndicator],
})
export class HealthModule {}
