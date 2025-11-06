import { Schema, model } from 'mongoose';

const OrderItemSchema = new Schema({
  configurationId: { type: Schema.Types.ObjectId, ref: 'CustomConfiguration', required: true },
  quantity: { type: Number, required: true },
  unitPrice: { type: Number, required: true },
  lineTotal: { type: Number, required: true }
}, { _id: true });

const TotalsSchema = new Schema({
  subtotal: Number,
  discounts: Number,
  tax: Number,
  shipping: Number,
  total: Number
}, { _id: false });

const OrderSchema = new Schema({
  userId: { type: String, required: true, index: true },
  orderNumber: { type: String, unique: true, sparse: true },
  items: { type: [OrderItemSchema], default: [] },
  shippingAddress: { type: Schema.Types.Mixed },
  billingAddress: { type: Schema.Types.Mixed },
  payment: { type: Schema.Types.Mixed },
  totals: { type: TotalsSchema },
  status: { type: String, default: 'created', index: true },
  placedAt: { type: Date, index: true }
}, { timestamps: true });

export const Order = model('Order', OrderSchema);


