import { Controller, Get, Post, Body, Res, HttpStatus, HttpException } from '@nestjs/common';
import { AppService } from './app.service';
import { ICreateUserParams, ILoginParams } from './app.types';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('publick-keys')
  async getPublicKeys() {
    return this.appService.getPublicKeys();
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
      throw new HttpException({
        success: false,
        message: 'Failed to register user'
      }, HttpStatus.BAD_REQUEST);
    }
  }

  @Post('login-user')
  async login(@Body() body: ILoginParams) {
    try {
      const token = await this.appService.login(body);
      return {
        success: true,
        message: 'Login successful',
        token: token
      }
    }
    catch(err) {
      throw new HttpException({
        success: false,
        message: 'Failed to login user'
      }, HttpStatus.BAD_REQUEST);
    }
  }
}
