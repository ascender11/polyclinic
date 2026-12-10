import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({
  collection: 'counters',
  versionKey: false,
})
export class Counter {
  @Prop({ type: String })
  _id!: string;

  @Prop({
    type: Number,
    required: true,
    default: 0,
  })
  seq!: number;
}

export const CounterSchema = SchemaFactory.createForClass(Counter);
