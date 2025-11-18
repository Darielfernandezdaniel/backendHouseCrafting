import { Module } from '@nestjs/common';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SendContactDataModule } from './send-contact-data/send-contact-data.module';
import { ConfigModule } from '@nestjs/config';
import { CustomThrottlerStorage } from './common/throttler/custom-throttler.storage';
import { ThrottlerConfigModule } from './common/throttler/throttler.module'; // ← Importa tu módulo
import * as Joi from 'joi';
import { RequestBloqInfoModule } from './request-bloq-info/request-bloq-info.module';
import { SitemapModule } from './sitemap/sitemap.module'; // ← Añadido
import { BloqModule } from './bloq/bloq.module';

@Module({
  imports: [
    RequestBloqInfoModule,
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      validationSchema: Joi.object({
        SENDGRID_API_KEY: Joi.string().required(),
      }),
    }),
    ThrottlerModule.forRootAsync({
      imports: [ThrottlerConfigModule], // ← Importa el módulo de throttler
      useFactory: (storage: CustomThrottlerStorage) => ({
        // ← Inyecta el storage
        throttlers: [
          {
            ttl: 60000,
            limit: 10,
          },
        ],
        storage: storage, // ← Usa el storage inyectado
      }),
      inject: [CustomThrottlerStorage], // ← Define qué inyectar
    }),
    SendContactDataModule,
    BloqModule,
    SitemapModule, // ← Agregado aquí
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
