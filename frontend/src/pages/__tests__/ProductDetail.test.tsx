import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import ProductDetail from '../ProductDetail';
import { CartProvider } from '../../context/CartContext';

vi.mock('../../api/client', () => ({
  api: {
    getProduct: vi.fn(),
  },
}));

const { api } = await import('../../api/client');

describe('ProductDetail', () => {
  it('shows loading state initially', () => {
    vi.mocked(api.getProduct).mockImplementation(() => new Promise(() => {}));
    render(
      <CartProvider>
        <MemoryRouter initialEntries={['/products/1']}>
          <Routes>
            <Route path="/products/:id" element={<ProductDetail />} />
          </Routes>
        </MemoryRouter>
      </CartProvider>
    );
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it('displays product details after successful fetch', async () => {
    const mockProduct = {
      id: '1',
      name: 'Test Product',
      description: 'Test Description',
      price: 99.99,
      currency: 'USD',
      categoryId: 'cat1',
      imageUrl: '/test.jpg',
      inStock: true,
      tags: ['test'],
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
    };
    vi.mocked(api.getProduct).mockResolvedValue(mockProduct);
    render(
      <CartProvider>
        <MemoryRouter initialEntries={['/products/1']}>
          <Routes>
            <Route path="/products/:id" element={<ProductDetail />} />
          </Routes>
        </MemoryRouter>
      </CartProvider>
    );
    
    await waitFor(() => {
      expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
    });
    
    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
    expect(screen.getByText('$99.99')).toBeInTheDocument();
  });

  it('displays error message on failed fetch', async () => {
    vi.mocked(api.getProduct).mockRejectedValue(new Error('Network error'));
    render(
      <CartProvider>
        <MemoryRouter initialEntries={['/products/999']}>
          <Routes>
            <Route path="/products/:id" element={<ProductDetail />} />
          </Routes>
        </MemoryRouter>
      </CartProvider>
    );
    
    await waitFor(() => {
      expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
    });
    
    expect(screen.getByText(/error/i)).toBeInTheDocument();
  });

  it('displays error message when product not found (404)', async () => {
    vi.mocked(api.getProduct).mockRejectedValue(new Error('Product not found'));
    render(
      <CartProvider>
        <MemoryRouter initialEntries={['/products/nonexistent']}>
          <Routes>
            <Route path="/products/:id" element={<ProductDetail />} />
          </Routes>
        </MemoryRouter>
      </CartProvider>
    );
    
    await waitFor(() => {
      expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
    });
    
    expect(screen.getByText(/error/i)).toBeInTheDocument();
  });

  it('displays stock status', async () => {
    const mockProduct = {
      id: '1',
      name: 'Test Product',
      description: 'Test Description',
      price: 99.99,
      currency: 'USD',
      categoryId: 'cat1',
      imageUrl: '/test.jpg',
      inStock: false,
      tags: ['test'],
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
    };
    vi.mocked(api.getProduct).mockResolvedValue(mockProduct);
    render(
      <CartProvider>
        <MemoryRouter initialEntries={['/products/1']}>
          <Routes>
            <Route path="/products/:id" element={<ProductDetail />} />
          </Routes>
        </MemoryRouter>
      </CartProvider>
    );
    
    await waitFor(() => {
  expect(screen.getByText(/no/i)).toBeInTheDocument();
    });
  });

  it('displays product tags', async () => {
    const mockProduct = {
      id: '1',
      name: 'Test Product',
      description: 'Test Description',
      price: 99.99,
      currency: 'USD',
      categoryId: 'cat1',
      imageUrl: '/test.jpg',
      inStock: true,
      tags: ['test', 'sample'],
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
    };
    vi.mocked(api.getProduct).mockResolvedValue(mockProduct);
    render(
      <CartProvider>
        <MemoryRouter initialEntries={['/products/1']}>
          <Routes>
            <Route path="/products/:id" element={<ProductDetail />} />
          </Routes>
        </MemoryRouter>
      </CartProvider>
    );
    
    await waitFor(() => {
      expect(screen.getByText('test')).toBeInTheDocument();
      expect(screen.getByText('sample')).toBeInTheDocument();
    });
  });
});