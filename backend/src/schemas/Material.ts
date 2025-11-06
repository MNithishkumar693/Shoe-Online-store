import { Schema, model } from 'mongoose';

const MaterialSchema = new Schema({
  name: { type: String, required: true },
  code: { type: String, required: true, unique: true, index: true },
  family: { type: String, required: true },
  tier: { type: String, default: 'standard' },
  baseMultiplier: { type: Number, default: 1 },
  colorRestrictions: { type: Schema.Types.Mixed },
  textureIds: { type: [String], default: [] },
  finishOptions: { type: Schema.Types.Mixed },
  images: { type: [String], default: [] },
  metadata: { type: Schema.Types.Mixed }
}, { timestamps: true });

export const Material = model('Material', MaterialSchema);


