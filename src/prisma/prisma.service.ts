import './wsl-net.js';
import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';
import { withVerifyFullSsl } from './neon-url.js';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor(configService: ConfigService) {
    const logger = new Logger('PrismaPool');
    const adapter = new PrismaPg(
      {
        connectionString: withVerifyFullSsl(
          configService.getOrThrow<string>('DATABASE_URL'),
        ),
      },
      {
        onPoolError: (error) => {
          logger.error(error.message);
        },
      },
    );
    super({ adapter });
  }

  async onModuleInit() {
    await this.$connect();
    console.log('Prisma connected');
  }

  async onModuleDestroy() {
    await this.$disconnect();
    console.log('Prisma disconnected');
  }

  cleanDatabase() {
    return Promise.all([
      this.payment.deleteMany(),
      this.orderItem.deleteMany(),
      this.cartItem.deleteMany(),
      this.order.deleteMany(),
      this.cart.deleteMany(),
      this.product.deleteMany(),
      this.category.deleteMany(),
      this.user.deleteMany(),
    ]);
  }
}
