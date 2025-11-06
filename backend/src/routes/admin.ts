import { Router } from 'express';
import { z } from 'zod';
import { requireAuth } from '../security/requireAuth';
import { BaseProduct } from '../schemas/BaseProduct';
import { Material } from '../schemas/Material';
import { Color } from '../schemas/Color';
import { Order } from '../schemas/Order';

export const adminRouter = Router();

function requireAdmin(req: any, res: any, next: any) {
  if (!req.user?.roles?.includes('admin')) {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
}

adminRouter.use(requireAuth, requireAdmin);

// Products
adminRouter.get('/products', async (_req, res) => {
  const products = await BaseProduct.find({}).sort({ createdAt: -1 });
  res.json(products);
});

const ProductSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().optional(),
  basePrice: z.number().min(0),
  availableZones: z.array(z.string()).optional(),
  sizeRange: z.any().optional(),
  tags: z.array(z.string()).optional(),
  status: z.enum(['active', 'archived']).optional()
});

adminRouter.post('/products', async (req, res) => {
  const parsed = ProductSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());
  const product = await BaseProduct.create(parsed.data);
  res.status(201).json(product);
});

adminRouter.patch('/products/:id', async (req, res) => {
  const product = await BaseProduct.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!product) return res.status(404).json({ error: 'Not found' });
  res.json(product);
});

adminRouter.delete('/products/:id', async (req, res) => {
  await BaseProduct.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

// Materials
adminRouter.get('/materials', async (_req, res) => {
  const materials = await Material.find({}).sort({ createdAt: -1 });
  res.json(materials);
});

const MaterialSchema = z.object({
  name: z.string().min(1),
  code: z.string().min(1),
  family: z.string().min(1),
  tier: z.string().optional(),
  baseMultiplier: z.number().optional(),
  surcharge: z.number().optional()
});

adminRouter.post('/materials', async (req, res) => {
  const parsed = MaterialSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());
  const material = await Material.create(parsed.data);
  res.status(201).json(material);
});

adminRouter.patch('/materials/:id', async (req, res) => {
  const material = await Material.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!material) return res.status(404).json({ error: 'Not found' });
  res.json(material);
});

adminRouter.delete('/materials/:id', async (req, res) => {
  await Material.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

// Colors
adminRouter.get('/colors', async (_req, res) => {
  const colors = await Color.find({}).sort({ createdAt: -1 });
  res.json(colors);
});

const ColorSchema = z.object({
  name: z.string().min(1),
  hex: z.string().regex(/^#?[0-9a-fA-F]{6}$/),
  surcharge: z.number().optional()
});

adminRouter.post('/colors', async (req, res) => {
  const parsed = ColorSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());
  const color = await Color.create(parsed.data);
  res.status(201).json(color);
});

adminRouter.patch('/colors/:id', async (req, res) => {
  const color = await Color.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!color) return res.status(404).json({ error: 'Not found' });
  res.json(color);
});

adminRouter.delete('/colors/:id', async (req, res) => {
  await Color.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

// Orders
adminRouter.get('/orders', async (_req, res) => {
  const orders = await Order.find({}).populate('items.configurationId').sort({ placedAt: -1 });
  res.json(orders);
});

adminRouter.patch('/orders/:id', async (req, res) => {
  const { status } = req.body;
  const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
  if (!order) return res.status(404).json({ error: 'Not found' });
  res.json(order);
});

