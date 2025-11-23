import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import cookieParser from 'cookie-parser';
import { ValidationPipe } from '@nestjs/common'; 

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: ['error', 'warn', 'log', 'debug', 'verbose'],
  });

   app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // elimina campos extra
    forbidNonWhitelisted: true, // lanza error si hay campos extra
    transform: true, // convierte tipos automáticamente
  }));

  app.use(cookieParser());
  app.enableCors({
  origin: ['http://localhost:3000', 'https://cinevault.vercel.app'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  });

  await app.listen(3002);
  console.log(`Server running on port 3002`);
}
bootstrap();
