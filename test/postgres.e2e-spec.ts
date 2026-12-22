import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

describe('Postgres (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/ready reports postgres up', async () => {
    const response = await request(app.getHttpServer())
      .get('/ready')
      .expect(200);
    expect(response.body.status).toBe('ok');
    expect(response.body.info.postgres.status).toBe('up');
  });

  it('/postgres returns the live database identity', async () => {
    const response = await request(app.getHttpServer())
      .get('/postgres')
      .expect(200);
    expect(response.body.version).toMatch(/PostgreSQL/);
    expect(response.body.database).toBeTruthy();
    expect(response.body.now).toBeTruthy();
  });

  afterEach(async () => {
    await app.close();
  });
});
