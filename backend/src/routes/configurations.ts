import { Router } from 'express';
import { z } from 'zod';
import { requireAuth } from '../security/requireAuth';
import { CustomConfiguration } from '../schemas/CustomConfiguration';
import { computePrice } from '../utils/pricing';

export const configurationRouter = Router();

const ZonesSchema = z.array(z.object({
  zoneKey: z.string(),
  materialId: z.string(),
  colorId: z.string().optional(),
  textureId: z.string().optional(),
  customColorHex: z.string().regex(/^#?[0-9a-fA-F]{6}$/).optional()
}));

const SaveConfigSchema = z.object({
  productId: z.string(),
  zones: ZonesSchema,
  size: z.object({ system: z.enum(['US','EU','UK']), value: z.number().min(1) }),
  finish: z.object({ glossLevel: z.number().min(0).max(1), stitchColorId: z.string().optional() }).optional(),
  quantity: z.number().min(1).default(1),
  name: z.string().optional(),
  publicShare: z.boolean().optional()
});

configurationRouter.post('/', requireAuth, async (req, res) => {
  const parsed = SaveConfigSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());
  const input = parsed.data;

  const pricing = await computePrice(input.productId, input.zones, input.size, input.finish, input.quantity);

  const created = await CustomConfiguration.create({
    userId: req.user!.id,
    productId: input.productId,
    zones: input.zones,
    size: input.size,
    finish: input.finish,
    quantity: input.quantity,
    priceBreakdown: pricing.breakdown,
    finalPrice: pricing.total,
    hash: pricing.hash,
    name: input.name,
    publicShare: input.publicShare || false
  });

  res.status(201).json({ id: created._id, finalPrice: created.finalPrice, priceBreakdown: created.priceBreakdown });
});

configurationRouter.get('/', requireAuth, async (req, res) => {
  const configs = await CustomConfiguration.find({ userId: req.user!.id }).sort({ updatedAt: -1 });
  res.json(configs);
});

configurationRouter.get('/:id', requireAuth, async (req, res) => {
  const config = await CustomConfiguration.findOne({ _id: req.params.id, userId: req.user!.id });
  if (!config) return res.status(404).json({ error: 'Not found' });
  res.json(config);
});


