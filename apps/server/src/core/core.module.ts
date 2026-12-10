import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

import { CounterModule } from './mongoose/counter.module.js';
import { MongooseModelsModule } from './mongoose/mongoose-models.module.js';

@Module({
  imports: [
    CounterModule,
    MongooseModelsModule,
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.getOrThrow<string>('MONGODB_URI'),
      }),
    }),
  ],
})
export class CoreModule {}
