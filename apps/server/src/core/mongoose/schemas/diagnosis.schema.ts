import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import { applyIdTransform } from './schema-options.js';

@Schema({
  collection: 'diagnoses',
  versionKey: false,
})
export class Diagnosis {
  @Prop({ type: Number, required: true })
  _id!: number;

  @Prop({ type: String, required: true, unique: true })
  code!: string;

  @Prop({ type: String, required: true })
  name!: string;
}

export const DiagnosisSchema = SchemaFactory.createForClass(Diagnosis);

applyIdTransform(DiagnosisSchema);
