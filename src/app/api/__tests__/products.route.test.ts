import { describe, it, expect, vi } from 'vitest';
import { GET } from '../products/route';

vi.mock('@/lib/prisma', () => ({
  prisma: {
    product: {
      findMany: vi.fn().mockResolvedValue([{ id: '1', name: 'p1', slug: 'p1', price: 100, currency: 'XOF', images: [], createdAt: new Date(), updatedAt: new Date(), description: 'd', inStock: 1 }])
    }
  }
}));

describe('GET /api/products', () => {
  it('returns a list of products', async () => {
    const res = await GET();
    const json = await res.json();
    expect(Array.isArray(json)).toBe(true);
    expect(json[0].name).toBe('p1');
  });
});
