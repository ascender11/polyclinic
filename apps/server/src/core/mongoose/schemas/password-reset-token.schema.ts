import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import { applyIdTransform } from './schema-options.js';
import { User } from './user.schema.js';

@Schema({
  collection: 'passwordResetTokens',
  timestamps: {
    createdAt: true,
    updatedAt: false,
  },
  versionKey: false,
})
export class PasswordResetToken {
  @Prop({ type: Number, required: true })
  _id!: number;

  @Prop({ type: String, required: true, unique: true })
  tokenHash!: string;

  @Prop({ type: Date, required: true })
  expiresAt!: Date;

  @Prop({
    type: Number,
    ref: User.name,
    required: true,
  })
  userId!: number;

  createdAt!: Date;
}

export const PasswordResetTokenSchema = SchemaFactory.createForClass(PasswordResetToken);

PasswordResetTokenSchema.index({ userId: 1, expiresAt: 1 });

applyIdTransform(PasswordResetTokenSchema);
