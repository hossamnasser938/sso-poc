import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { ICreateUserParams, ILoginParams } from './app.types';

@Injectable()
export class AppService {
  async registerUser(body: ICreateUserParams) {
    try {
      await axios.post('http://localhost:3003/api/register-user', body);
    }
    catch(err) {
      console.error(`failed to register user ${err}`);
      throw err;
    }
  }
}
