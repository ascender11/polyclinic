import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import bcrypt from 'bcrypt';

import { PrismaService } from '@/core/prisma/prisma.service';
import { Prisma } from '@/generated/client';

import type { LoginDto } from './dto/login.dto';
import type { RefreshTokenDto } from './dto/refresh-token.dto';
import type { RegisterDto } from './dto/register.dto';
import { TokensService } from './tokens.service';
import type { AuthenticatedUser } from './types/authenticated-user.type';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly tokensService: TokensService
  ) {}

  async register(dto: RegisterDto) {
    const passwordHash = await bcrypt.hash(dto.password, 12);

    let user: AuthenticatedUser;

    try {
      user = await this.prisma.user.create({
        data: {
          email: dto.email,
          passwordHash,
        },
        select: {
          id: true,
          email: true,
          role: true,
        },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new ConflictException('Email is already registered');
      }

      throw error;
    }

    return this.createAuthResponse(user);
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: {
        email: dto.email,
      },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.passwordHash);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.createAuthResponse(user);
  }

  async refresh(dto: RefreshTokenDto) {
    const payload = await this.tokensService.verifyRefreshToken(dto.refreshToken);
    const tokenHash = this.tokensService.hashToken(dto.refreshToken);

    const user = await this.prisma.user.findUnique({
      where: { id: payload.sub },
      select: {
        id: true,
        email: true,
        role: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    const tokens = await this.tokensService.generateJwtTokens(user);

    await this.prisma.$transaction(async (transaction) => {
      const deleted = await transaction.refreshToken.deleteMany({
        where: {
          tokenHash,
          userId: user.id,
          expiresAt: { gt: new Date() },
        },
      });

      if (deleted.count !== 1) {
        throw new UnauthorizedException('Invalid refresh token');
      }

      await transaction.refreshToken.create({
        data: {
          tokenHash: tokens.refreshTokenHash,
          expiresAt: tokens.refreshTokenExpiresAt,
          userId: user.id,
        },
      });
    });

    return {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user,
    };
  }

  async logout(dto: RefreshTokenDto) {
    const payload = await this.tokensService.verifyRefreshToken(dto.refreshToken);
    const tokenHash = this.tokensService.hashToken(dto.refreshToken);

    await this.prisma.refreshToken.deleteMany({
      where: {
        tokenHash,
        userId: payload.sub,
      },
    });

    return {
      message: 'Logged out successfully',
    };
  }

  async getCurrentUser(user: AuthenticatedUser) {
    return user;
  }

  private async createAuthResponse(user: AuthenticatedUser) {
    const tokens = await this.tokensService.generateJwtTokens(user);

    await this.prisma.refreshToken.create({
      data: {
        tokenHash: tokens.refreshTokenHash,
        expiresAt: tokens.refreshTokenExpiresAt,
        userId: user.id,
      },
    });

    return {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
    };
  }
}
