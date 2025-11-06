import { Router } from 'express';
import { BaseProduct } from '../schemas/BaseProduct';
import { Material } from '../schemas/Material';
import { Color } from '../schemas/Color';

export const productRouter = Router();

productRouter.get('/', async (_req, res) => {
  const products = await BaseProduct.find({ status: 'active' }).limit(50);
  res.json(products);
});

productRouter.get('/:id', async (req, res) => {
  const product = await BaseProduct.findById(req.params.id);
  if (!product) return res.status(404).json({ error: 'Not found' });
  res.json(product);
});

productRouter.get('/catalog/materials', async (_req, res) => {
  const materials = await Material.find({}).limit(200);
  res.json(materials);
});

productRouter.get('/catalog/colors', async (_req, res) => {
  const colors = await Color.find({}).limit(500);
  res.json(colors);
});


