import { Module } from '@nestjs/common';

import { CounterModule } from '@/core/mongoose/counter.module.js';
import { MongooseModelsModule } from '@/core/mongoose/mongoose-models.module.js';
import { AuthModule } from '@/modules/auth/auth.module.js';

import { DiagnosesController } from './diagnoses.controller.js';
import { DiagnosesService } from './diagnoses.service.js';

@Module({
  imports: [AuthModule, CounterModule, MongooseModelsModule],
  controllers: [DiagnosesController],
  providers: [DiagnosesService],
})
export class DiagnosesModule {}
