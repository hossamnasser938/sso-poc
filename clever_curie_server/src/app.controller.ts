import { Controller, Get, Post, Body } from '@nestjs/common';
import { AppService } from './app.service';
import { ICreateUserParams, ILoginParams } from './app.types';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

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
}
