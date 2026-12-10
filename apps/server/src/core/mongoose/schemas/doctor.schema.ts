import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import { applyIdTransform } from './schema-options.js';

@Schema({
  collection: 'doctors',
  versionKey: false,
})
export class Doctor {
  @Prop({ type: Number, required: true })
  _id!: number;

  @Prop({ type: String, required: true })
  fullName!: string;

  @Prop({ type: String, required: true })
  specialty!: string;

  @Prop({
    type: String,
    enum: ['FIRST', 'SECOND', 'THIRD'],
    required: true,
  })
  category!: string;
}

export const DoctorSchema = SchemaFactory.createForClass(Doctor);

applyIdTransform(DoctorSchema);
