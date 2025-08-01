import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Optional: Serve static files
  app.useStaticAssets(join(__dirname, '..', 'uploads'));

  await app.listen(3000);
  console.log('App running on http://localhost:3000');
}
bootstrap();
