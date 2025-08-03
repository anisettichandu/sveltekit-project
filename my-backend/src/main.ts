import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS (add this line)
  app.enableCors();

  await app.listen(3006);
}
bootstrap();

