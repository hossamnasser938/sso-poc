import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import axios from 'axios';
import * as jwkToPem from 'jwk-to-pem';

interface IdentityServiceKey {
  kid: string;
  kty: 'RSA' | 'EC'; // Keycloak uses RSA by default
  alg: string;
  use: string;
  n: string;
  e: string;
}

interface IdentityServiceKeys {
  keys: IdentityServiceKey[];
}

@Injectable()
export class KeycloakJwtGuard implements CanActivate {
  private publicKeys: Map<string, string> = new Map();
  private readonly jwtService: JwtService;

  constructor() {
    this.jwtService = new JwtService();
    this.fetchPublicKeys();
  }

  private async fetchPublicKeys() {
    try {
      const response = await axios.get<IdentityServiceKeys>(
        'http://identity_server:3001/api/publick-keys',
      );

      // Store each key by its kid
      response.data.keys.forEach((key) => {
        const pemKey = this.convertToPEM(key);
        this.publicKeys.set(key.kid, pemKey);
      });
    } catch (error) {
      console.error('Failed to fetch Identity Service public keys:', error);
    }
  }

  private convertToPEM(key: IdentityServiceKey): string {
    // Convert JWK to PEM using jwk-to-pem library
    return jwkToPem({
      kty: key.kty,
      n: key.n,
      e: key.e,
      kid: key.kid,
      use: key.use,
    } as jwkToPem.JWK);
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);

    if (!token) {
      throw new UnauthorizedException('No token provided');
    }

    try {
      // Decode the token header to get the key ID
      const [headerBase64] = token.split('.');
      const header = JSON.parse(Buffer.from(headerBase64, 'base64').toString());

      // Get the matching public key
      const publicKey = this.publicKeys.get(header.kid);
      if (!publicKey) {
        throw new UnauthorizedException('Invalid token: unknown key ID');
      }

      const payload = await this.jwtService.verifyAsync(token, {
        publicKey,
        algorithms: ['RS256'], // Keycloak uses RS256 by default
      });

      // Verify token issuer
      if (payload.iss !== 'http://keycloak:8080/realms/master') {
        throw new UnauthorizedException('Invalid token issuer');
      }

      // Verify token audience (azp)
      if (payload.azp !== 'client') {
        throw new UnauthorizedException('Invalid token audience');
      }

      // Add the decoded token to the request for use in controllers
      request['user'] = payload;

      return true;
    } catch (error) {
      console.error('Token verification failed:', error);
      throw new UnauthorizedException('Invalid token');
    }
  }

  private extractTokenFromHeader(request: any): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
