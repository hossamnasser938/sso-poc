import { Injectable } from '@nestjs/common';
import axios from 'axios';

const KEYCLOAK_BASE_URL = process.env.KEYCLOAK_BASE_URL || '';
const KEYCLOAK_REALM = process.env.KEYCLOAK_REALM || '';
const CLIENT_ID = process.env.CLIENT_ID || '';
const CLIENT_SECRET = process.env.CLIENT_SECRET || '';
const REDIRECT_URI = process.env.REDIRECT_URI || '';

@Injectable()
export class AppService {
  async getToken(code: string) {
    try {
      const params = new URLSearchParams();
      params.append('grant_type', 'authorization_code');
      params.append('scope', 'openid');
      params.append('client_id', CLIENT_ID);
      params.append('client_secret', CLIENT_SECRET);
      params.append('redirect_uri', REDIRECT_URI);
      params.append('code', code);

      const response = await axios.post(
        `${KEYCLOAK_BASE_URL}/realms/${KEYCLOAK_REALM}/protocol/openid-connect/token`,
        params,
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        },
      );

      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }
}
