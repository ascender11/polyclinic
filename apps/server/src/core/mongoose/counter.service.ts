import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import type { Model } from 'mongoose';

import { Counter } from './schemas/counter.schema.js';

@Injectable()
export class CounterService {
  constructor(
    @InjectModel(Counter.name)
    private readonly counterModel: Model<Counter>
  ) {}

  async nextId(name: string): Promise<number> {
    const counter = await this.counterModel
      .findByIdAndUpdate(
        name,
        { $inc: { seq: 1 } },
        {
          new: true,
          upsert: true,
          setDefaultsOnInsert: true,
        }
      )
      .lean();

    return counter!.seq;
  }
}
