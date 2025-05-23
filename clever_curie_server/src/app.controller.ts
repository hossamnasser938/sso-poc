import { Controller, Get, Post, Body } from '@nestjs/common';
import { AppService } from './app.service';
import { ICreateUserParams, ILoginParams } from './app.types';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('register-user')
  async registerUser(@Body() body: ICreateUserParams) {
    try {
      await this.appService.registerUser(body);
      return {  
        success: true,
        message: 'User registered successfully'
      }
    }
    catch(err) {
      return {
        success: false,
        message: 'Failed to register user'
      }
    }
  }

  @Post('logi-user')
  async login(@Body() body: ILoginParams) {
    try {
      const token = await this.appService.login(body);
      return {
        success: true,
        message: 'Login successful',
      }
    }
    catch(err) {
      return {
        success: false,
        message: 'Failed to login'
      }
    }
  }
}
