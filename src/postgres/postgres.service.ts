import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

export type PostgresStatus = {
  version: string;
  database: string;
  now: string;
};

@Injectable()
export class PostgresService {
  constructor(private readonly prisma: PrismaService) {}

  async ping(): Promise<PostgresStatus> {
    const [row] = await this.prisma.$queryRaw<
      Array<{ version: string; database: string; now: Date }>
    >`SELECT version() AS version, current_database() AS database, now() AS now`;

    if (!row) {
      throw new Error('Postgres ping returned no rows');
    }

    return {
      version: row.version,
      database: row.database,
      now: row.now instanceof Date ? row.now.toISOString() : String(row.now),
    };
  }
}
