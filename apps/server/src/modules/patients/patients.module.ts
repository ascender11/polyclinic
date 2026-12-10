import { Module } from '@nestjs/common';

import { CounterModule } from '@/core/mongoose/counter.module.js';
import { MongooseModelsModule } from '@/core/mongoose/mongoose-models.module.js';
import { AuthModule } from '@/modules/auth/auth.module.js';

import { PatientsController } from './patients.controller.js';
import { PatientsService } from './patients.service.js';

@Module({
  imports: [AuthModule, CounterModule, MongooseModelsModule],
  controllers: [PatientsController],
  providers: [PatientsService],
})
export class PatientsModule {}
