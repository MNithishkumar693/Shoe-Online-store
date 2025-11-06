import { Schema, model } from 'mongoose';

const AddressSchema = new Schema({
  label: String,
  line1: String,
  line2: String,
  city: String,
  state: String,
  postalCode: String,
  country: String
}, { _id: false });

const UserSchema = new Schema({
  email: { type: String, required: true, unique: true, index: true },
  passwordHash: { type: String, required: true },
  name: { type: String, required: true },
  roles: { type: [String], default: ['user'] },
  addresses: { type: [AddressSchema], default: [] },
  defaultSize: { type: Number }
}, { timestamps: true });

export const User = model('User', UserSchema);


