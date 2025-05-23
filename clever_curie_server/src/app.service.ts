import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { ICreateUserParams, ILoginParams } from './app.types';

const REALM = 'master';
const KEYCLOAK_BASE_URL = 'http://localhost:8080';
// Admin endpoints
axios.defaults.baseURL = `${KEYCLOAK_BASE_URL}/admin/realms/${REALM}`;

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  private async getAdminAccessToken() {
    try {
      const params = new URLSearchParams();
      params.append('grant_type', 'password');
      params.append('client_id', 'admin-cli');
      params.append('username', 'admin');
      params.append('password', 'admin');
  
      const response = await axios.post(
        `${KEYCLOAK_BASE_URL}/realms/${REALM}/protocol/openid-connect/token`,
        params,
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          }
        }
      );
  
      return response.data.access_token;
    }
    catch(err) {
      console.error(`failed to get admin access token ${err}`);
      throw err;
    }
  }

  private async createUser(body: ICreateUserParams) {
    try {
      const token = await this.getAdminAccessToken();

      const response = await axios.post('users', {
        username: body.email,
        email: body.email,
        firstName: body.firstName,
        lastName: body.lastName,
        enabled: true,
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response.data;
    }
    catch(err) {
      console.error(`failed to create user ${err}`);
      throw err;
    }
  }

  private async getUser(email: string) {
    try {
      const token = await this.getAdminAccessToken();

      const response = await axios.get(`users?email=${email}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response.data[0];
    }
    catch(err) {
      console.error(`failed to get user id ${err}`);
      throw err;
    }
  }

  private async setUserPassword(userId: string, password: string) {
    try {
      const token = await this.getAdminAccessToken();

      const response = await axios.put(
        `users/${userId}/reset-password`,
        {
          type: 'password',
          value: password,
          temporary: false
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return response.data;
    }
    catch(err) {
      console.error(`failed to set user password ${err}`);
      throw err;
    }
  }

  async registerUser(body: ICreateUserParams) {
    try {
      const token = await this.getAdminAccessToken();

      await this.createUser(body);
      const user = await this.getUser(body.email);

      await this.setUserPassword(user.id, body.password)
    }
    catch(err) {
      console.error(`failed to register user ${err}`);
      throw err;
    }
  }

  async login(body: ILoginParams) {
    try {
      const token = await this.getAdminAccessToken();
    }
    catch(err) {
      console.error(`failed to login ${err}`);
      throw err;
    }
  }
}
