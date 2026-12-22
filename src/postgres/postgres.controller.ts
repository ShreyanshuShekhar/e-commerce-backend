import { Controller, Get } from '@nestjs/common';
import { PostgresService } from './postgres.service.js';

@Controller('postgres')
export class PostgresController {
  constructor(private readonly postgres: PostgresService) {}

  @Get()
  status() {
    return this.postgres.ping();
  }
}
