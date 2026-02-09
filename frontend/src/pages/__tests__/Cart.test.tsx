import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Cart from '../Cart';

vi.mock('../../api/client', () => ({
  api: {
    getProducts: vi.fn(),
  },
}));

const { api } = await import('../../api/client');

describe('Cart', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('displays cart header after loading', async () => {
    const mockProducts = [
      { id: 'prod1', name: 'Product 1', price: 129.99, description: 'Desc 1', currency: 'USD', categoryId: 'cat1', imageUrl: '', inStock: true, tags: [], createdAt: '', updatedAt: '' },
      { id: 'prod13', name: 'Product 13', price: 24.99, description: 'Desc 13', currency: 'USD', categoryId: 'cat2', imageUrl: '', inStock: true, tags: [], createdAt: '', updatedAt: '' },
    ];
    vi.mocked(api.getProducts).mockResolvedValue(mockProducts);

    render(
      <MemoryRouter>
        <Cart />
      </MemoryRouter>
    );

    await vi.waitFor(() => {
      expect(screen.getByText('Cart')).toBeInTheDocument();
    });
  });

  it('displays cart items', async () => {
    const mockProducts = [
      { id: 'prod1', name: 'Wireless Headphones', price: 129.99, description: 'Desc', currency: 'USD', categoryId: 'cat1', imageUrl: '', inStock: true, tags: [], createdAt: '', updatedAt: '' },
      { id: 'prod13', name: 'Cotton T-Shirt', price: 24.99, description: 'Desc', currency: 'USD', categoryId: 'cat2', imageUrl: '', inStock: true, tags: [], createdAt: '', updatedAt: '' },
    ];
    vi.mocked(api.getProducts).mockResolvedValue(mockProducts);

    render(
      <MemoryRouter>
        <Cart />
      </MemoryRouter>
    );

    await vi.waitFor(() => {
      expect(screen.getByText('Wireless Headphones')).toBeInTheDocument();
      expect(screen.getByText('Cotton T-Shirt')).toBeInTheDocument();
    });
  });

  it('displays cart total', async () => {
    const mockProducts = [
      { id: 'prod1', name: 'Product 1', price: 129.99, description: 'Desc', currency: 'USD', categoryId: 'cat1', imageUrl: '', inStock: true, tags: [], createdAt: '', updatedAt: '' },
      { id: 'prod13', name: 'Product 13', price: 24.99, description: 'Desc', currency: 'USD', categoryId: 'cat2', imageUrl: '', inStock: true, tags: [], createdAt: '', updatedAt: '' },
    ];
    vi.mocked(api.getProducts).mockResolvedValue(mockProducts);

    render(
      <MemoryRouter>
        <Cart />
      </MemoryRouter>
    );

    await vi.waitFor(() => {
      expect(screen.getByText(/total:\s*\$284\.97/i)).toBeInTheDocument();
    });
  });

  it('displays email input and place order button', async () => {
    const mockProducts = [
      { id: 'prod1', name: 'Product 1', price: 129.99, description: 'Desc', currency: 'USD', categoryId: 'cat1', imageUrl: '', inStock: true, tags: [], createdAt: '', updatedAt: '' },
      { id: 'prod13', name: 'Product 13', price: 24.99, description: 'Desc', currency: 'USD', categoryId: 'cat2', imageUrl: '', inStock: true, tags: [], createdAt: '', updatedAt: '' },
    ];
    vi.mocked(api.getProducts).mockResolvedValue(mockProducts);

    render(
      <MemoryRouter>
        <Cart />
      </MemoryRouter>
    );

    await vi.waitFor(() => {
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /place order/i })).toBeInTheDocument();
    });
  });
});