import { Schema, model } from 'mongoose';

const ColorSchema = new Schema({
  name: { type: String, required: true },
  hex: { type: String, required: true, index: true },
  lab: { type: [Number], default: [] },
  surcharge: { type: Number, default: 0 },
  availability: { type: Schema.Types.Mixed }
}, { timestamps: true });

export const Color = model('Color', ColorSchema);


