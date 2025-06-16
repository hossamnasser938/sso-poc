import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { AppService } from './app.service';
import { KeycloakJwtGuard } from './auth/jwt.guard';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post('token')
  async getToken(@Body() body: { code: string }) {
    return this.appService.getToken(body.code);
  }

  @Get('test-auth-api')
  @UseGuards(KeycloakJwtGuard)
  async testAuthApi() {
    return {
      message: 'Test successful',
    };
  }
}
