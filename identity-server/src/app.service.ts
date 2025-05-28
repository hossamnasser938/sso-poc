import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { ICreateUserParams, ILoginParams } from './app.types';

const REALM = 'master';
const KEYCLOAK_BASE_URL = 'http://keycloak:8080';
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

  private async getUserAccessToken(email: string, password: string) {
    try {
      const params = new URLSearchParams();
      params.append('grant_type', 'password');
      params.append('client_id', 'admin-cli');
      params.append('username', email);
      params.append('password', password);
  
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

  private async validateClientAndRole(clientId: string, roleName: string) {
    const token = await this.getAdminAccessToken();

    // 1. Get the client
    const clientsResponse = await axios.get('clients', {
      headers: {
        'Authorization': `Bearer ${token}`
      },
      params: {
        clientId
      }
    });

    const client = clientsResponse.data[0];
    if (!client) {
      throw new Error(`Client ${clientId} not found`);
    }

    // 2. Get available roles for the client
    const rolesResponse = await axios.get(`clients/${client.id}/roles`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    const role = rolesResponse.data.find(r => r.name === roleName);
    if (!role) {
      throw new Error(`Role ${roleName} not found in client ${clientId}`);
    }

    return { client, role };
  }

  private async assignRoleToUser(userId: string, clientId: string, roleName: string) {
    try {
      const token = await this.getAdminAccessToken();
      const { client, role } = await this.validateClientAndRole(clientId, roleName);

      // Assign the client role to the user
      await axios.post(
        `users/${userId}/role-mappings/clients/${client.id}`,
        [{
          id: role.id,
          name: role.name,
          clientRole: true,
          composite: false,
          containerId: client.id
        }],
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
    } catch (error) {
      console.error('Error assigning role:', error.response?.data || error.message);
      throw error;
    }
  }

  private async createUser(body: ICreateUserParams) {
    const token = await this.getAdminAccessToken();

    // Create the user
    await axios.post('users', {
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

    const userData = await this.getUser(body.email);

    return userData;
  }

  async registerUser(body: ICreateUserParams) {
    try {
      // Validate client and role before creating user
      await this.validateClientAndRole(body.clientId, body.role);

      // Create the user
      const userData = await this.createUser(body);

      await this.setUserPassword(userData.id, body.password)

      // Assign the role to the user
      await this.assignRoleToUser(userData.id, body.clientId, body.role);

      return userData;
    }
    catch(err) {
      console.error(`failed to register user ${err}`);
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

  async login(body: ILoginParams) {
    try {
      const token = await this.getUserAccessToken(body.email, body.password);
      return token;
    }
    catch(err) {
      console.error(`failed to login ${err}`);
      throw err;
    }
  }
}
