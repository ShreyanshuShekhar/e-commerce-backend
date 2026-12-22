import { Test } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service.js';
import { PostgresService } from './postgres.service.js';

describe('PostgresService', () => {
  it('maps the ping row into a status payload', async () => {
    const prisma = {
      $queryRaw: async () => [
        {
          version: 'PostgreSQL 18.7',
          database: 'neondb',
          now: new Date('2026-12-22T00:00:00.000Z'),
        },
      ],
    };

    const moduleRef = await Test.createTestingModule({
      providers: [
        PostgresService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    await expect(moduleRef.get(PostgresService).ping()).resolves.toEqual({
      version: 'PostgreSQL 18.7',
      database: 'neondb',
      now: '2026-12-22T00:00:00.000Z',
    });
  });
});
