import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';

const PORT = process.env.PORT || 3002;
const FRONT_END_APP_PORT = 3001;

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);
  
  // Enable CORS for React frontend
  app.enableCors({
    origin: `http://localhost:${FRONT_END_APP_PORT}`, // React app URL
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    credentials: true,
  });

  // Add global prefix for API endpoints
  app.setGlobalPrefix('api');

  
  await app.listen(PORT);
  
  logger.log(`Application is running on: http://localhost:${PORT}`);
  logger.log(`API documentation available at: http://localhost:${PORT}/api`);
}
bootstrap();
