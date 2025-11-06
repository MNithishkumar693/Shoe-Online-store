import { Router } from 'express';
import { requireAuth } from '../security/requireAuth';
import { Order } from '../schemas/Order';
import { Cart } from '../schemas/Cart';

export const orderRouter = Router();

orderRouter.get('/', requireAuth, async (req, res) => {
  const orders = await Order.find({ userId: req.user!.id }).sort({ placedAt: -1 });
  res.json(orders);
});

orderRouter.post('/', requireAuth, async (req, res) => {
  const cart = await Cart.findOne({ userId: req.user!.id }).populate('items.configurationId');
  if (!cart || cart.items.length === 0) return res.status(400).json({ error: 'Cart is empty' });
  const subtotal = cart.items.reduce((sum, it: any) => sum + (it.configurationId?.finalPrice || 0) * it.quantity, 0);
  const order = await Order.create({
    userId: req.user!.id,
    items: cart.items.map((it: any) => ({ configurationId: it.configurationId._id, quantity: it.quantity, unitPrice: it.configurationId.finalPrice, lineTotal: it.configurationId.finalPrice * it.quantity })),
    totals: { subtotal, discounts: 0, tax: 0, shipping: 0, total: subtotal },
    status: 'created',
    placedAt: new Date()
  });
  res.status(201).json(order);
});


