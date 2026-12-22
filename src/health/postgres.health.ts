import { Injectable } from '@nestjs/common';
import { HealthIndicatorService } from '@nestjs/terminus';
import { PostgresService } from '../postgres/postgres.service.js';

@Injectable()
export class PostgresHealthIndicator {
  constructor(
    private readonly healthIndicatorService: HealthIndicatorService,
    private readonly postgres: PostgresService,
  ) {}

  isHealthy(key: string) {
    return this.healthIndicatorService
      .check(key)
      .attempt(() => this.postgres.ping())
      .withSuccessData(({ database }) => ({ database }))
      .withTimeout('5s');
  }
}
