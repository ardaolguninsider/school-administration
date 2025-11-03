import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './_common/exceptions/http.exception.filter';
import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { ValidationError } from 'class-validator';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,                // --> body’de tanımlı olmayan alanları otomatik atar
    forbidNonWhitelisted: true,     // --> body’de tanımlı olmayan alan varsa hata fırlatır
    transform: true,                // --> payload’ları DTO sınıflarına dönüştürür
    exceptionFactory: (errors: ValidationError[]) => {
      const findFirstError = (errs: ValidationError[]): string | undefined => {
        for (const err of errs) {
          if (err.constraints) {
            return Object.values(err.constraints)[0];
          }
          if (err.children && err.children.length) {
            const childError = findFirstError(err.children);
            if (childError) {
              return childError;
            }
          }
        }
        return undefined;
      };
      const firstError = findFirstError(errors) || 'Validation failed';
      return new BadRequestException(firstError);
    }
  }));

  app.useGlobalFilters(new HttpExceptionFilter());

  // Swagger setup
  const config = new DocumentBuilder()
    .setTitle('School Manager API')
    .setDescription('API documentation – School Management System')
    .setVersion('1.0')
    .addBearerAuth()               // JWT kullanıyorsan Bearer auth ekleyebilirsin
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  const PORT = process.env.PORT || 3000;
  await app.listen(PORT);
  console.log(`Application is running on: http://localhost:${PORT}/api`);
  console.log(`Swagger UI available at: http://localhost:${PORT}/docs`);
}

bootstrap();
