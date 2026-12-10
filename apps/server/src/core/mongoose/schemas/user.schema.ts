import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import { UserRole } from '@/shared/constants/enums';

import { applyIdTransform } from './schema-options.js';

@Schema({
  collection: 'users',
  timestamps: true,
  versionKey: false,
})
export class User {
  @Prop({ type: Number, required: true })
  _id!: number;

  @Prop({ type: String, required: true, unique: true })
  email!: string;

  @Prop({ type: String, required: true })
  passwordHash!: string;

  @Prop({
    type: String,
    enum: Object.values(UserRole),
    default: UserRole.REGISTRAR,
    required: true,
  })
  role!: UserRole;

  createdAt!: Date;
  updatedAt!: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);

applyIdTransform(UserSchema);
