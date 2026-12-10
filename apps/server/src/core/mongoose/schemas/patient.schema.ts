import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import { applyIdTransform } from './schema-options.js';

@Schema({
  collection: 'patients',
  versionKey: false,
})
export class Patient {
  @Prop({ type: Number, required: true })
  _id!: number;

  @Prop({ type: String, required: true, unique: true })
  medicalCardNumber!: string;

  @Prop({ type: String, required: true })
  fullName!: string;

  @Prop({ type: Date, required: true })
  birthDate!: Date;

  @Prop({ type: String, required: true })
  address!: string;

  @Prop({
    type: String,
    enum: ['MALE', 'FEMALE'],
    required: true,
  })
  gender!: string;

  @Prop({ type: Number, default: 0 })
  discount!: number;
}

export const PatientSchema = SchemaFactory.createForClass(Patient);

applyIdTransform(PatientSchema);
