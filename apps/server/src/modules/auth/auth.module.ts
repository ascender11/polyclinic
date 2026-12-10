import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';

import { CounterModule } from '@/core/mongoose/counter.module.js';
import { MongooseModelsModule } from '@/core/mongoose/mongoose-models.module.js';
import jwtConfig from '@/shared/config/jwt/jwt.config.js';
import jwtRefreshConfig from '@/shared/config/jwt-refresh/jwt-refresh.config.js';

import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { RolesGuard } from './guards/roles.guard.js';
import { JwtStrategy } from './strategies/jwt.strategy.js';
import { TokensService } from './tokens.service.js';

@Module({
  imports: [
    ConfigModule.forFeature(jwtConfig),
    ConfigModule.forFeature(jwtRefreshConfig),
    PassportModule.register({
      defaultStrategy: 'jwt',
    }),
    JwtModule.registerAsync(jwtConfig.asProvider()),
    CounterModule,
    MongooseModelsModule,
  ],
  controllers: [AuthController],
  providers: [AuthService, TokensService, JwtStrategy, JwtAuthGuard, RolesGuard],
  exports: [AuthService, JwtAuthGuard, RolesGuard],
})
export class AuthModule {}
