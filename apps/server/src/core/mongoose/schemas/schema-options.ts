import type { Schema } from 'mongoose';

export const applyIdTransform = (schema: Schema) => {
  const transform = (_document: unknown, returnedObject: Record<string, unknown>) => {
    returnedObject.id = returnedObject._id;
    delete returnedObject._id;
    delete returnedObject.__v;

    return returnedObject;
  };

  schema.set('toJSON', { transform });
  schema.set('toObject', { transform });
};
