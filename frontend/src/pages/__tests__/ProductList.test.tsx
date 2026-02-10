import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ProductList from '../ProductList';
import { CartProvider } from '../../context/CartContext';

vi.mock('../../api/client', () => ({
  api: {
    getProducts: vi.fn(),
    getCategories: vi.fn(),
  },
}));

const { api } = await import('../../api/client');

describe('ProductList', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows loading state initially', () => {
    vi.mocked(api.getProducts).mockImplementation(() => new Promise(() => {}));
    vi.mocked(api.getCategories).mockImplementation(() => new Promise(() => {}));
    
    render(
      <CartProvider>
        <MemoryRouter>
          <ProductList />
        </MemoryRouter>
      </CartProvider>
    );
    expect(screen.getByText(/loading products/i)).toBeInTheDocument();
  });

  it('displays products after successful fetch', async () => {
    const mockProducts = [
      { id: 'prod1', name: 'Wireless Headphones', price: 129.99, description: 'Desc', currency: 'USD', categoryId: 'cat1', imageUrl: '', inStock: true, tags: [], createdAt: '', updatedAt: '' },
      { id: 'prod2', name: 'Mechanical Keyboard', price: 149.99, description: 'Desc', currency: 'USD', categoryId: 'cat1', imageUrl: '', inStock: true, tags: [], createdAt: '', updatedAt: '' },
    ];
    const mockCategories = [
      { id: 'cat1', name: 'Electronics', slug: 'electronics', description: 'Desc', productCount: 12 },
      { id: 'cat2', name: 'Apparel', slug: 'apparel', description: 'Desc', productCount: 9 },
    ];
    
    vi.mocked(api.getProducts).mockResolvedValue(mockProducts);
    vi.mocked(api.getCategories).mockResolvedValue(mockCategories);

    render(
      <CartProvider>
        <MemoryRouter>
          <ProductList />
        </MemoryRouter>
      </CartProvider>
    );

    await vi.waitFor(() => {
      expect(screen.getByText('Wireless Headphones')).toBeInTheDocument();
      expect(screen.getByText('Mechanical Keyboard')).toBeInTheDocument();
    });
  });

  it('displays error message on failed fetch', async () => {
    vi.mocked(api.getProducts).mockRejectedValue(new Error('Network error'));
    vi.mocked(api.getCategories).mockRejectedValue(new Error('Network error'));

    render(
      <CartProvider>
        <MemoryRouter>
          <ProductList />
        </MemoryRouter>
      </CartProvider>
    );

    await vi.waitFor(() => {
      expect(screen.getByText(/error/i)).toBeInTheDocument();
    });
  });

  it('displays prices for products', async () => {
    const mockProducts = [
      { id: 'prod1', name: 'Test Product', price: 29.99, description: 'Desc', currency: 'USD', categoryId: 'cat1', imageUrl: '', inStock: true, tags: [], createdAt: '', updatedAt: '' },
    ];
    const mockCategories = [{ id: 'cat1', name: 'Test', slug: 'test', description: '', productCount: 1 }];
    
    vi.mocked(api.getProducts).mockResolvedValue(mockProducts);
    vi.mocked(api.getCategories).mockResolvedValue(mockCategories);

    render(
      <CartProvider>
        <MemoryRouter>
          <ProductList />
        </MemoryRouter>
      </CartProvider>
    );

    await vi.waitFor(() => {
      expect(screen.getByText(/\$29\.99/i)).toBeInTheDocument();
    });
  });

  it('renders empty list when no products returned', async () => {
    vi.mocked(api.getProducts).mockResolvedValue([]);
    vi.mocked(api.getCategories).mockResolvedValue([]);

    render(
      <CartProvider>
        <MemoryRouter>
          <ProductList />
        </MemoryRouter>
      </CartProvider>
    );

    await vi.waitFor(() => {
      expect(screen.getByText(/no products found/i)).toBeInTheDocument();
    });
  });
});