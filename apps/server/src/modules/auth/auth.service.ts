import { randomBytes } from 'node:crypto';

import { BadRequestException, ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import bcrypt from 'bcrypt';
import type { Model } from 'mongoose';

import { CounterService } from '@/core/mongoose/counter.service.js';
import { PasswordResetToken } from '@/core/mongoose/schemas/password-reset-token.schema.js';
import { RefreshToken } from '@/core/mongoose/schemas/refresh-token.schema.js';
import { User } from '@/core/mongoose/schemas/user.schema.js';

import type { ChangePasswordDto } from './dto/change-password.dto.js';
import type { ForgotPasswordDto } from './dto/forgot-password.dto.js';
import type { LoginDto } from './dto/login.dto.js';
import type { RefreshTokenDto } from './dto/refresh-token.dto.js';
import type { RegisterDto } from './dto/register.dto.js';
import type { ResetPasswordDto } from './dto/reset-password.dto.js';
import { TokensService } from './tokens.service.js';
import type { AuthenticatedUser } from './types/authenticated-user.type.js';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<User>,
    @InjectModel(RefreshToken.name)
    private readonly refreshTokenModel: Model<RefreshToken>,
    @InjectModel(PasswordResetToken.name)
    private readonly passwordResetTokenModel: Model<PasswordResetToken>,
    private readonly counterService: CounterService,
    private readonly tokensService: TokensService,
    private readonly configService: ConfigService
  ) {}

  async register(dto: RegisterDto) {
    const passwordHash = await bcrypt.hash(dto.password, 12);
    const id = await this.counterService.nextId('users');

    try {
      const user = await this.userModel.create({
        _id: id,
        email: dto.email,
        passwordHash,
      });

      return this.createAuthResponse(this.toAuthenticatedUser(user));
    } catch (error) {
      if (this.isDuplicateKeyError(error)) {
        throw new ConflictException('Email is already registered');
      }

      throw error;
    }
  }

  async login(dto: LoginDto) {
    const user = await this.userModel.findOne({ email: dto.email }).exec();

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.passwordHash);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.createAuthResponse(this.toAuthenticatedUser(user));
  }

  async refresh(dto: RefreshTokenDto) {
    const payload = await this.tokensService.verifyRefreshToken(dto.refreshToken);
    const tokenHash = this.tokensService.hashToken(dto.refreshToken);

    const user = await this.userModel.findById(payload.sub).exec();

    if (!user) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    const deleted = await this.refreshTokenModel
      .findOneAndDelete({
        tokenHash,
        userId: user._id,
        expiresAt: { $gt: new Date() },
      })
      .exec();

    if (!deleted) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    const authenticatedUser = this.toAuthenticatedUser(user);
    const tokens = await this.tokensService.generateJwtTokens(authenticatedUser);

    await this.saveRefreshToken(authenticatedUser.id, tokens.refreshTokenHash, tokens.refreshTokenExpiresAt);

    return {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user: authenticatedUser,
    };
  }

  async logout(dto: RefreshTokenDto) {
    const payload = await this.tokensService.verifyRefreshToken(dto.refreshToken);
    const tokenHash = this.tokensService.hashToken(dto.refreshToken);

    await this.refreshTokenModel
      .deleteOne({
        tokenHash,
        userId: payload.sub,
      })
      .exec();

    return {
      message: 'Logged out successfully',
    };
  }

  async forgotPassword(dto: ForgotPasswordDto) {
    const user = await this.userModel.findOne({ email: dto.email }).select('_id').exec();

    if (!user) {
      return {
        message: 'If the account exists, a password reset link has been generated',
      };
    }

    const token = randomBytes(32).toString('hex');
    const tokenHash = this.tokensService.hashToken(token);
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

    await this.passwordResetTokenModel
      .deleteMany({
        userId: user._id,
      })
      .exec();

    await this.savePasswordResetToken(user._id, tokenHash, expiresAt);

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
    const now = new Date();

    const resetToken = await this.passwordResetTokenModel
      .findOneAndDelete({
        tokenHash,
        expiresAt: { $gt: now },
      })
      .exec();

    if (!resetToken) {
      throw new BadRequestException('Invalid or expired password reset token');
    }

    const passwordHash = await bcrypt.hash(dto.newPassword, 12);

    const user = await this.userModel
      .findByIdAndUpdate(resetToken.userId, { $set: { passwordHash } }, { new: true })
      .exec();

    if (!user) {
      throw new BadRequestException('Invalid or expired password reset token');
    }

    await Promise.all([
      this.passwordResetTokenModel
        .deleteMany({
          userId: resetToken.userId,
        })
        .exec(),
      this.refreshTokenModel
        .deleteMany({
          userId: resetToken.userId,
        })
        .exec(),
    ]);

    return {
      message: 'Password has been reset successfully',
    };
  }

  async changePassword(user: AuthenticatedUser, dto: ChangePasswordDto) {
    const existingUser = await this.userModel.findById(user.id).select('_id passwordHash').exec();

    if (!existingUser) {
      throw new UnauthorizedException('User not found');
    }

    const isPasswordValid = await bcrypt.compare(dto.currentPassword, existingUser.passwordHash);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Current password is incorrect');
    }

    const passwordHash = await bcrypt.hash(dto.newPassword, 12);

    await this.userModel.updateOne({ _id: user.id }, { $set: { passwordHash } }).exec();

    await Promise.all([
      this.refreshTokenModel.deleteMany({ userId: user.id }).exec(),
      this.passwordResetTokenModel.deleteMany({ userId: user.id }).exec(),
    ]);

    return {
      message: 'Password has been changed successfully',
    };
  }

  async getCurrentUser(user: AuthenticatedUser) {
    return user;
  }

  private async createAuthResponse(user: AuthenticatedUser) {
    const tokens = await this.tokensService.generateJwtTokens(user);

    await this.saveRefreshToken(user.id, tokens.refreshTokenHash, tokens.refreshTokenExpiresAt);

    return {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user,
    };
  }

  private async saveRefreshToken(userId: number, tokenHash: string, expiresAt: Date) {
    const id = await this.counterService.nextId('refreshTokens');

    await this.refreshTokenModel.create({
      _id: id,
      tokenHash,
      expiresAt,
      userId,
    });
  }

  private async savePasswordResetToken(userId: number, tokenHash: string, expiresAt: Date) {
    const id = await this.counterService.nextId('passwordResetTokens');

    await this.passwordResetTokenModel.create({
      _id: id,
      tokenHash,
      expiresAt,
      userId,
    });
  }

  private toAuthenticatedUser(user: User): AuthenticatedUser {
    return {
      id: user._id,
      email: user.email,
      role: user.role as AuthenticatedUser['role'],
    };
  }

  private isDuplicateKeyError(error: unknown): boolean {
    return typeof error === 'object' && error !== null && 'code' in error && error.code === 11000;
  }
}
