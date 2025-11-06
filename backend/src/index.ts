import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import { createServer } from './server';

const PORT = Number(process.env.PORT || 4000);
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/custom_shoe_dev';

async function main() {
  try {
    await mongoose.connect(MONGO_URI);
    const app = createServer();
    app.listen(PORT, () => {
      console.log(`API listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server', err);
    process.exit(1);
  }
}

void main();


