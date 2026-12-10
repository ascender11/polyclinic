import { Module } from '@nestjs/common';

import { CounterModule } from '@/core/mongoose/counter.module.js';
import { MongooseModelsModule } from '@/core/mongoose/mongoose-models.module.js';
import { AuthModule } from '@/modules/auth/auth.module.js';

import { DoctorsController } from './doctors.controller.js';
import { DoctorsService } from './doctors.service.js';

@Module({
  imports: [AuthModule, CounterModule, MongooseModelsModule],
  controllers: [DoctorsController],
  providers: [DoctorsService],
})
export class DoctorsModule {}
