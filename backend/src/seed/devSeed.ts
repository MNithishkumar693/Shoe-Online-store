import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
import { BaseProduct } from '../schemas/BaseProduct';
import { Material } from '../schemas/Material';
import { Color } from '../schemas/Color';
import { User } from '../schemas/User';
import bcrypt from 'bcrypt';

async function run() {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/custom_shoe_dev';
  await mongoose.connect(uri);
  await Promise.all([
    Material.deleteMany({}),
    Color.deleteMany({}),
    BaseProduct.deleteMany({})
  ]);
  const mats = await Material.insertMany([
    { name: 'Leather', code: 'LEA', family: 'leather', tier: 'premium', baseMultiplier: 1.3 },
    { name: 'Canvas', code: 'CAN', family: 'canvas', tier: 'standard', baseMultiplier: 1.0 },
    { name: 'Mesh', code: 'MSH', family: 'mesh', tier: 'standard', baseMultiplier: 1.1 },
    { name: 'Suede', code: 'SUE', family: 'leather', tier: 'premium', baseMultiplier: 1.4 }
  ]);
  const cols = await Color.insertMany([
    { name: 'Black', hex: '#000000', surcharge: 0 },
    { name: 'White', hex: '#FFFFFF', surcharge: 0 },
    { name: 'Red', hex: '#D32F2F', surcharge: 1 },
    { name: 'Blue', hex: '#1976D2', surcharge: 1 },
    { name: 'Green', hex: '#388E3C', surcharge: 1 },
    { name: 'Gray', hex: '#757575', surcharge: 0 }
  ]);
  await BaseProduct.create({
    name: 'Runner One',
    slug: 'runner-one',
    description: 'Lightweight everyday runner',
    basePrice: 120,
    availableZones: ['toeBox','upper','tongue','heel','outsole','laces','lining'],
    allowedMaterialsByZone: {},
    allowedColorsByZone: {},
    sizeRange: { us: [6, 14] },
    tags: ['running','casual'],
    status: 'active'
  });
  const adminPassword = await bcrypt.hash('admin123', 10);
  await User.findOneAndUpdate(
    { email: 'admin@example.com' },
    { email: 'admin@example.com', passwordHash: adminPassword, name: 'Admin', roles: ['user', 'admin'] },
    { upsert: true }
  );
  console.log('Seeded materials:', mats.length, 'colors:', cols.length, 'product: 1', 'admin user created');
  await mongoose.disconnect();
}

run().catch(err => { console.error(err); process.exit(1); });
