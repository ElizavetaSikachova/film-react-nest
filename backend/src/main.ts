import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import 'dotenv/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  const port = configService.get<number>('PORT') || 3000;
  const globalPrefix =
    configService.get<string>('GLOBAL_PREFIX') || 'api/afisha';

  app.setGlobalPrefix(globalPrefix);
  app.enableCors();
  await app.listen(port);
}
bootstrap();
