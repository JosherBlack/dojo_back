import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

import basicAuth from 'express-basic-auth';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();

  app.use(

    ['/api', '/api-json', '/api-yaml'],
    basicAuth({
      challenge: true,
      users: { dojo: 'dojo2025' },
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('Dojo System')
    .setDescription('The Dojo System API description')
    .setVersion('1.0')
    .addTag('Dojo System')
    .build();

  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);

  // listFiles();

  await app.listen(3001);
}
bootstrap().catch((err) => {
  console.error(err);
  process.exit(1);
});
