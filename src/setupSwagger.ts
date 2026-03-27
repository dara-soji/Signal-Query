import { INestApplication } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

export const setupSwaggerDocs = (app: INestApplication) => {
  const config = new DocumentBuilder()
    .setTitle('SignalQuery API')
    .setDescription('AI-powered company intelligence API for querying structured business data in plain English.')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);
};
