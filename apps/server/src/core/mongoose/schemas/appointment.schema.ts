import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import { Diagnosis } from './diagnosis.schema.js';
import { Doctor } from './doctor.schema.js';
import { Patient } from './patient.schema.js';
import { applyIdTransform } from './schema-options.js';

@Schema({
  collection: 'appointments',
  versionKey: false,
})
export class Appointment {
  @Prop({ type: Number, required: true })
  _id!: number;

  @Prop({ type: Number, required: true, unique: true })
  ticketNumber!: number;

  @Prop({ type: Date, required: true })
  visitDate!: Date;

  @Prop({ type: String, required: true })
  purpose!: string;

  @Prop({ type: Number, required: true })
  cost!: number;

  @Prop({
    type: Number,
    ref: Doctor.name,
    required: true,
  })
  doctorId!: number;

  @Prop({
    type: Number,
    ref: Patient.name,
    required: true,
  })
  patientId!: number;

  @Prop({
    type: Number,
    ref: Diagnosis.name,
    required: true,
  })
  diagnosisId!: number;
}

export const AppointmentSchema = SchemaFactory.createForClass(Appointment);

applyIdTransform(AppointmentSchema);
