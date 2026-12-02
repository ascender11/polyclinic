import { randomBytes } from 'node:crypto';

import { BadRequestException, ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import bcrypt from 'bcrypt';

import { PrismaService } from '@/core/prisma/prisma.service';
import { Prisma } from '@/generated/client';

import type { ChangePasswordDto } from './dto/change-password.dto';
import type { ForgotPasswordDto } from './dto/forgot-password.dto';
import type { LoginDto } from './dto/login.dto';
import type { RefreshTokenDto } from './dto/refresh-token.dto';
import type { RegisterDto } from './dto/register.dto';
import type { ResetPasswordDto } from './dto/reset-password.dto';
import { TokensService } from './tokens.service';
import type { AuthenticatedUser } from './types/authenticated-user.type';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly tokensService: TokensService,
    private readonly configService: ConfigService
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

  async forgotPassword(dto: ForgotPasswordDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
      select: { id: true },
    });

    if (!user) {
      return {
        message: 'If the account exists, a password reset link has been generated',
      };
    }

    const token = randomBytes(32).toString('hex');
    const tokenHash = this.tokensService.hashToken(token);
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

    await this.prisma.$transaction(async (transaction) => {
      await transaction.passwordResetToken.deleteMany({
        where: { userId: user.id },
      });

      await transaction.passwordResetToken.create({
        data: {
          tokenHash,
          expiresAt,
          userId: user.id,
        },
      });
    });

    const resetUrl = new URL('/reset-password', this.configService.getOrThrow<string>('FRONTEND_URL'));

    resetUrl.searchParams.set('token', token);

    return {
      message: 'Password reset link generated',
      resetUrl: resetUrl.toString(),
      expiresAt,
    };
  }

  async resetPassword(dto: ResetPasswordDto) {
    const tokenHash = this.tokensService.hashToken(dto.token);

    const resetToken = await this.prisma.passwordResetToken.findUnique({
      where: { tokenHash },
      select: {
        id: true,
        userId: true,
        expiresAt: true,
      },
    });

    const now = new Date();

    if (!resetToken || resetToken.expiresAt <= now) {
      throw new BadRequestException('Invalid or expired password reset token');
    }

    const passwordHash = await bcrypt.hash(dto.newPassword, 12);

    await this.prisma.$transaction(async (transaction) => {
      const deleted = await transaction.passwordResetToken.deleteMany({
        where: {
          id: resetToken.id,
          tokenHash,
          expiresAt: { gt: now },
        },
      });

      if (deleted.count !== 1) {
        throw new BadRequestException('Invalid or expired password reset token');
      }

      await transaction.user.update({
        where: { id: resetToken.userId },
        data: { passwordHash },
      });

      await transaction.passwordResetToken.deleteMany({
        where: { userId: resetToken.userId },
      });

      await transaction.refreshToken.deleteMany({
        where: { userId: resetToken.userId },
      });
    });

    return {
      message: 'Password has been reset successfully',
    };
  }

  async changePassword(user: AuthenticatedUser, dto: ChangePasswordDto) {
    const existingUser = await this.prisma.user.findUnique({
      where: { id: user.id },
      select: {
        id: true,
        passwordHash: true,
      },
    });

    if (!existingUser) {
      throw new UnauthorizedException('User not found');
    }

    const isPasswordValid = await bcrypt.compare(dto.currentPassword, existingUser.passwordHash);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Current password is incorrect');
    }

    const passwordHash = await bcrypt.hash(dto.newPassword, 12);

    await this.prisma.$transaction(async (transaction) => {
      await transaction.user.update({
        where: { id: user.id },
        data: { passwordHash },
      });

      await transaction.refreshToken.deleteMany({
        where: { userId: user.id },
      });

      await transaction.passwordResetToken.deleteMany({
        where: { userId: user.id },
      });
    });

    return {
      message: 'Password has been changed successfully',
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
