
import * as dns from 'node:dns';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  dns.setServers(['8.8.8.8', '8.8.4.4']);

  console.log('Google DNS configured');

  try {
    const records = await dns.promises.resolveSrv(
      '_mongodb._tcp.employee-api01.pqlqtsc.mongodb.net',
    );
    console.log('MongoDB DNS records:', records);
  } catch (error) {
    console.error('MongoDB DNS test failed:', error);
  }

  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const port = process.env.PORT || 3000;

  await app.listen(port, '0.0.0.0');

  console.log(`Magtan LMS API running on port ${port}`);
}

bootstrap();
