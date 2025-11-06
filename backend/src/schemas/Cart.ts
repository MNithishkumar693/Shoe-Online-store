import { Schema, model } from 'mongoose';

const CartItemSchema = new Schema({
  configurationId: { type: Schema.Types.ObjectId, ref: 'CustomConfiguration', required: true },
  quantity: { type: Number, required: true, default: 1 },
  unitPriceAtAdd: { type: Number },
  lineTotal: { type: Number }
}, { _id: true });

const CartSchema = new Schema({
  userId: { type: String, required: true, unique: true, index: true },
  items: { type: [CartItemSchema], default: [] },
  promoCodes: { type: [String], default: [] },
  totals: { type: Schema.Types.Mixed }
}, { timestamps: true });

export const Cart = model('Cart', CartSchema);


