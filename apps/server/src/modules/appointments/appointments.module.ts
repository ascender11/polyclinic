import { Module } from '@nestjs/common';

import { CounterModule } from '@/core/mongoose/counter.module.js';
import { MongooseModelsModule } from '@/core/mongoose/mongoose-models.module.js';

import { AuthModule } from '../auth/auth.module.js';
import { AppointmentsController } from './appointments.controller.js';
import { AppointmentsService } from './appointments.service.js';

@Module({
  imports: [AuthModule, CounterModule, MongooseModelsModule],
  controllers: [AppointmentsController],
  providers: [AppointmentsService],
})
export class AppointmentsModule {}
