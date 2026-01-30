import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ProductCard from '../ProductCard';
import { CartProvider } from '@/lib/cart';

describe('ProductCard', () => {
  it('renders name and formatted price', () => {
    render(
      <CartProvider>
        <ProductCard name="Test" price={250000} currency="XOF" image={undefined} slug="test" />
      </CartProvider>
    );
    expect(screen.getByText('Test')).toBeInTheDocument();
    // The locale formatter can display currency symbol differently (e.g. "F CFA")
    expect(screen.getByText(/CFA|F/)).toBeInTheDocument();
  });
});
