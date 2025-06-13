import { Controller, Get, UseGuards } from '@nestjs/common';
import { AppService } from './app.service';
import { KeycloakJwtGuard } from './auth/jwt.guard';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('test-auth-api')
  @UseGuards(KeycloakJwtGuard)
  async testAuthApi() {
    return {
      message: 'Test successful'
    }
  }
}
