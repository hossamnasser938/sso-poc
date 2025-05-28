import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { ICreateUserParams, ILoginParams } from './app.types';

@Injectable()
export class AppService {
  async registerUser(body: ICreateUserParams) {
    try {
      await axios.post('http://identity:3003/api/register-user', {
        ...body,
        clientId: 'clever_curie',
      });
    }
    catch(err) {
      console.error(`failed to register user ${err}`);
      throw err;
    }
  }

  async login(body: ILoginParams) {
    try {
      const response = await axios.post('http://identity:3003/api/login-user', {
        ...body,
        clientId: 'clever_curie',
      });
      return response.data.token;
    }
    catch(err) {
      console.error(`failed to login ${err}`);
      throw err;
    }
  }
}
