import { createHash, randomUUID } from 'node:crypto';

import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

import jwtConfig from '@/shared/config/jwt/jwt.config';
import type { JwtConfig } from '@/shared/config/jwt/jwt.config.schema';
import jwtRefreshConfig from '@/shared/config/jwt-refresh/jwt-refresh.config';
import type { JwtRefreshConfig } from '@/shared/config/jwt-refresh/jwt-refresh.config.schema';

import type { AuthenticatedUser } from './types/authenticated-user.type';

type RefreshTokenPayload = {
  sub: number;
  email: string;
  type: 'refresh';
  jti: string;
  exp: number;
};

@Injectable()
export class TokensService {
  constructor(
    private readonly jwtService: JwtService,
    @Inject(jwtConfig.KEY)
    private readonly jwtConfiguration: JwtConfig,
    @Inject(jwtRefreshConfig.KEY)
    private readonly jwtRefreshConfiguration: JwtRefreshConfig
  ) {}

  async generateJwtTokens(user: AuthenticatedUser) {
    const payload = {
      sub: user.id,
      email: user.email,
    };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(
        { ...payload, type: 'access' },
        {
          secret: this.jwtConfiguration.secret,
          expiresIn: this.jwtConfiguration.expiresIn,
        }
      ),
      this.jwtService.signAsync(
        { ...payload, type: 'refresh', jti: randomUUID() },
        {
          secret: this.jwtRefreshConfiguration.secret,
          expiresIn: this.jwtRefreshConfiguration.expiresIn,
        }
      ),
    ]);

    const refreshPayload = await this.jwtService.verifyAsync<RefreshTokenPayload>(refreshToken, {
      secret: this.jwtRefreshConfiguration.secret,
    });

    return {
      accessToken,
      refreshToken,
      refreshTokenHash: this.hashToken(refreshToken),
      refreshTokenExpiresAt: new Date(refreshPayload.exp * 1000),
    };
  }

  async verifyRefreshToken(token: string): Promise<RefreshTokenPayload> {
    try {
      const payload = await this.jwtService.verifyAsync<RefreshTokenPayload>(token, {
        secret: this.jwtRefreshConfiguration.secret,
      });

      if (payload.type !== 'refresh' || !Number.isInteger(payload.sub) || !payload.jti) {
        throw new UnauthorizedException('Invalid refresh token');
      }

      return payload;
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }
}
