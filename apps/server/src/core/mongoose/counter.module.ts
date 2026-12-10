import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { CounterService } from './counter.service.js';
import { Counter, CounterSchema } from './schemas/counter.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Counter.name,
        schema: CounterSchema,
      },
    ]),
  ],
  providers: [CounterService],
  exports: [CounterService],
})
export class CounterModule {}
