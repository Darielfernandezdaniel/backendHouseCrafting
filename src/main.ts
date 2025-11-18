import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { join } from 'path';
import { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.useStaticAssets(join(__dirname, '..', 'public'));

  app.enableCors({
    origin: [
      'http://localhost:4200',
      'https://housecrafting.es',
      'http://housecrafting.es',
    ],
    credentials: true,
  });

  // app.use(new OriginCheckMiddleWare().use);

  const config = new DocumentBuilder()
    .setTitle('House Crafting API') // título visible en la UI
    .setDescription('Documentación de la API del proyecto Homing')
    .setVersion('1.0')
    .addTag('contact') // etiqueta para agrupar endpoints
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);
  app.useGlobalPipes(new ValidationPipe());
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
