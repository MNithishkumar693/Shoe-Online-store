import { Schema, model } from 'mongoose';

const ZoneSchema = new Schema({
  zoneKey: { type: String, required: true },
  materialId: { type: String, required: true },
  colorId: { type: String },
  textureId: { type: String },
  customColorHex: { type: String }
}, { _id: false });

const PriceBreakdownSchema = new Schema({
  basePrice: Number,
  zones: [{ zoneKey: String, cost: Number }],
  finishCost: Number,
  sizeModifier: Number,
  discounts: Number,
  subtotal: Number,
  tax: Number,
  shipping: Number,
  total: Number
}, { _id: false });

const CustomConfigurationSchema = new Schema({
  userId: { type: String, index: true },
  productId: { type: String, required: true, index: true },
  zones: { type: [ZoneSchema], required: true },
  size: { type: Schema.Types.Mixed, required: true },
  finish: { type: Schema.Types.Mixed },
  quantity: { type: Number, default: 1 },
  priceBreakdown: { type: PriceBreakdownSchema },
  finalPrice: { type: Number },
  hash: { type: String, unique: true, sparse: true },
  thumbnailUrl: { type: String },
  name: { type: String },
  publicShare: { type: Boolean, default: false },
  shareSlug: { type: String, unique: true, sparse: true }
}, { timestamps: true });

export const CustomConfiguration = model('CustomConfiguration', CustomConfigurationSchema);


