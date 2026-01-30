import { describe, it, expect, vi, beforeEach } from 'vitest';
import { POST, PUT, DELETE } from '../admin/produits/route';

// Ensure admin password default matches the implementation fallback
process.env.ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

vi.mock('@/lib/prisma', () => ({
  prisma: {
    product: {
      findUnique: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn()
    }
  }
}));

import { prisma } from '@/lib/prisma';

function makeHeaders(password?: string) {
  return {
    get: (name: string) => {
      if (name === 'x-admin-password') return password || 'admin123';
      return null;
    }
  } as unknown as Headers;
}

describe('Admin /api/admin/produits routes', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('POST creates a product when data is valid and slug is free', async () => {
    (prisma.product.findUnique as any).mockResolvedValue(null);
    const created = { id: '1', name: 'Test', slug: 'test', price: 100, currency: 'XOF', images: [], inStock: 5 };
    (prisma.product.create as any).mockResolvedValue(created);

    const body = { name: 'Test', slug: 'test', price: 100, currency: 'XOF', inStock: 5, images: [] };
    const req = {
      json: async () => body,
      headers: makeHeaders('admin123')
    } as any;

    const res = await POST(req as any);
    expect(res.status).toBe(201);
    const json = await res.json();
    expect(json.name).toBe('Test');
  });

  it('POST returns 400 when required fields missing', async () => {
    const req = {
      json: async () => ({}),
      headers: makeHeaders('admin123')
    } as any;

    const res = await POST(req as any);
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.error).toBeDefined();
  });

  it('PUT updates a product when authorized', async () => {
    const updated = { id: '1', name: 'Updated', slug: 'updated', price: 200, currency: 'XOF', images: [], inStock: 3 };
    (prisma.product.update as any).mockResolvedValue(updated);

    const body = { id: '1', name: 'Updated', slug: 'updated', price: 200, currency: 'XOF', inStock: 3, images: [] };
    const req = {
      json: async () => body,
      headers: makeHeaders('admin123')
    } as any;

    const res = await PUT(req as any);
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.name).toBe('Updated');
  });

  it('DELETE removes a product when id provided and authorized', async () => {
    (prisma.product.delete as any).mockResolvedValue({ id: '1' });

    const req = {
      url: 'http://localhost/api/admin/produits?id=1',
      headers: makeHeaders('admin123')
    } as any;

    const res = await DELETE(req as any);
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.success).toBe(true);
  });

  it('Unauthorized requests return 401', async () => {
    const req = {
      json: async () => ({}),
      headers: makeHeaders('wrong')
    } as any;

    const res = await POST(req as any);
    expect(res.status).toBe(401);
    const json = await res.json();
    expect(json.error).toBe('Unauthorized');
  });
});
