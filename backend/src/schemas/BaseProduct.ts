import { Schema, model } from 'mongoose';

const BaseProductSchema = new Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true, index: true },
  description: String,
  basePrice: { type: Number, required: true },
  modelUrl: String,
  thumbnailUrl: String,
  availableZones: { type: [String], default: [] },
  allowedMaterialsByZone: { type: Schema.Types.Mixed, default: {} },
  allowedColorsByZone: { type: Schema.Types.Mixed, default: {} },
  sizeRange: { type: Schema.Types.Mixed },
  tags: { type: [String], default: [] },
  status: { type: String, default: 'active', index: true }
}, { timestamps: true });

export const BaseProduct = model('BaseProduct', BaseProductSchema);


