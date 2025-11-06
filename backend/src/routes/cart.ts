import { Router } from 'express';
import { z } from 'zod';
import { requireAuth } from '../security/requireAuth';
import { Cart } from '../schemas/Cart';

export const cartRouter = Router();

cartRouter.get('/', requireAuth, async (req, res) => {
  let cart = await Cart.findOne({ userId: req.user!.id }).populate('items.configurationId');
  if (!cart) cart = await Cart.create({ userId: req.user!.id, items: [] });
  res.json(cart);
});

const AddItemSchema = z.object({ configurationId: z.string(), quantity: z.number().min(1).default(1) });

cartRouter.post('/items', requireAuth, async (req, res) => {
  const parsed = AddItemSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());
  const { configurationId, quantity } = parsed.data;
  const cart = await Cart.findOneAndUpdate(
    { userId: req.user!.id },
    { $push: { items: { configurationId, quantity } } },
    { new: true, upsert: true }
  );
  res.status(201).json(cart);
});


