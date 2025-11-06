import crypto from 'crypto';
import { BaseProduct } from '../schemas/BaseProduct';
import { Material } from '../schemas/Material';
import { Color } from '../schemas/Color';

type ZoneInput = { zoneKey: string; materialId: string; colorId?: string; textureId?: string; customColorHex?: string };
type SizeInput = { system: 'US'|'EU'|'UK'; value: number };
type FinishInput = { glossLevel?: number; stitchColorId?: string } | undefined;

export async function computePrice(productId: string, zones: ZoneInput[], size: SizeInput, finish: FinishInput, quantity: number) {
  const product = await BaseProduct.findById(productId);
  if (!product) throw new Error('Product not found');

  const materialsMap = new Map<string, number>();
  for (const z of zones) {
    if (!materialsMap.has(z.materialId)) {
      const mat = await Material.findById(z.materialId);
      materialsMap.set(z.materialId, mat?.baseMultiplier || 1);
    }
  }

  const colorSurcharges = new Map<string, number>();
  for (const z of zones) {
    if (z.colorId && !colorSurcharges.has(z.colorId)) {
      const col = await Color.findById(z.colorId);
      colorSurcharges.set(z.colorId, col?.surcharge || 0);
    }
  }

  const areaWeight = 1 / Math.max(1, zones.length); // naive even weight per zone

  const zoneCosts = zones.map(z => {
    const matMul = materialsMap.get(z.materialId) || 1;
    const colorFee = z.colorId ? (colorSurcharges.get(z.colorId) || 0) : 0;
    const textureFee = z.textureId ? 2 : 0;
    return { zoneKey: z.zoneKey, cost: +(matMul * areaWeight * 20 + colorFee + textureFee).toFixed(2) };
  });

  const basePrice = product.basePrice;
  const finishCost = finish?.glossLevel ? +(finish.glossLevel * 5).toFixed(2) : 0;
  const sizeModifier = size.value >= 12 ? 3 : size.value >= 9 ? 1.5 : 0; // sample tiers

  const subtotal = +(basePrice + zoneCosts.reduce((s, z) => s + z.cost, 0) + finishCost + sizeModifier).toFixed(2);
  const total = +(subtotal * quantity).toFixed(2);

  const normalized = JSON.stringify({ productId, zones: zones.map(z => ({ ...z })).sort((a,b)=>a.zoneKey.localeCompare(b.zoneKey)), size, finish, quantity });
  const hash = 'sha256:' + crypto.createHash('sha256').update(normalized).digest('hex');

  return {
    total,
    breakdown: {
      basePrice,
      zones: zoneCosts,
      finishCost,
      sizeModifier,
      discounts: 0,
      subtotal,
      tax: 0,
      shipping: 0,
      total
    },
    hash
  };
}


