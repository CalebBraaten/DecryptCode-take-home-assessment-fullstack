import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Cart from '../Cart';
import { CartContextType, CartItem } from '../../context/CartContext';

vi.mock('../../api/client', () => ({
  api: {
    getProducts: vi.fn(),
  },
}));

const { api } = await import('../../api/client') as any;

let mockCartContext: Partial<CartContextType>;

vi.mock('../../context/CartContext', () => ({
  CartProvider: ({ children }: { children: React.ReactNode }) => children,
  useCart: () => mockCartContext,
}));

describe('Cart', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockCartContext = {
      cartItems: [],
      addToCart: vi.fn(),
      removeFromCart: vi.fn(),
      updateQuantity: vi.fn(),
      clearCart: vi.fn(),
      getCartItemsCount: () => 0,
      getCartTotal: () => 0,
    };
  });

  it('displays empty cart message when no items', async () => {
    (api.getProducts as any).mockResolvedValue([]);

    render(
      <MemoryRouter>
        <Cart />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Cart')).toBeInTheDocument();
      expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
    });
  });

  it('displays cart items when items are added', async () => {
    const mockProducts = [
      { id: 'prod1', name: 'Wireless Headphones', price: 129.99, description: 'Desc', currency: 'USD', categoryId: 'cat1', imageUrl: '', inStock: true, tags: [], createdAt: '', updatedAt: '' },
      { id: 'prod13', name: 'Cotton T-Shirt', price: 24.99, description: 'Desc', currency: 'USD', categoryId: 'cat2', imageUrl: '', inStock: true, tags: [], createdAt: '', updatedAt: '' },
    ];
    (api.getProducts as any).mockResolvedValue(mockProducts);

    const cartItems: CartItem[] = [
      { productId: 'prod1', quantity: 2 },
      { productId: 'prod13', quantity: 1 },
    ];

    mockCartContext = {
      cartItems,
      addToCart: vi.fn(),
      removeFromCart: vi.fn(),
      updateQuantity: vi.fn(),
      clearCart: vi.fn(),
      getCartItemsCount: () => 3,
      getCartTotal: (products: Record<string, { price: number }>) => {
        return cartItems.reduce((total, item) => {
          const product = products[item.productId];
          if (!product) return total;
          return total + (product.price * item.quantity);
        }, 0);
      },
    };

    render(
      <MemoryRouter>
        <Cart />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Wireless Headphones')).toBeInTheDocument();
      expect(screen.getByText('Cotton T-Shirt')).toBeInTheDocument();
    });
  });

  it('displays cart total', async () => {
    const mockProducts = [
      { id: 'prod1', name: 'Product 1', price: 129.99, description: 'Desc', currency: 'USD', categoryId: 'cat1', imageUrl: '', inStock: true, tags: [], createdAt: '', updatedAt: '' },
      { id: 'prod13', name: 'Product 13', price: 24.99, description: 'Desc', currency: 'USD', categoryId: 'cat2', imageUrl: '', inStock: true, tags: [], createdAt: '', updatedAt: '' },
    ];
    (api.getProducts as any).mockResolvedValue(mockProducts);

    const cartItems: CartItem[] = [
      { productId: 'prod1', quantity: 2 },
      { productId: 'prod13', quantity: 1 },
    ];

    mockCartContext = {
      cartItems,
      addToCart: vi.fn(),
      removeFromCart: vi.fn(),
      updateQuantity: vi.fn(),
      clearCart: vi.fn(),
      getCartItemsCount: () => 3,
      getCartTotal: (products: Record<string, { price: number }>) => {
        return cartItems.reduce((total, item) => {
          const product = products[item.productId];
          if (!product) return total;
          return total + (product.price * item.quantity);
        }, 0);
      },
    };

    render(
      <MemoryRouter>
        <Cart />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/total:\s*\$284\.97/i)).toBeInTheDocument();
    });
  });

  it('displays email input and place order button when cart has items', async () => {
    const mockProducts = [
      { id: 'prod1', name: 'Product 1', price: 129.99, description: 'Desc', currency: 'USD', categoryId: 'cat1', imageUrl: '', inStock: true, tags: [], createdAt: '', updatedAt: '' },
    ];
    (api.getProducts as any).mockResolvedValue(mockProducts);

    mockCartContext = {
      cartItems: [{ productId: 'prod1', quantity: 1 }],
      addToCart: vi.fn(),
      removeFromCart: vi.fn(),
      updateQuantity: vi.fn(),
      clearCart: vi.fn(),
      getCartItemsCount: () => 1,
      getCartTotal: (products: Record<string, { price: number }>) => {
        const product = products['prod1'];
        if (!product) return 0;
        return product.price;
      },
    };

    render(
      <MemoryRouter>
        <Cart />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /place order/i })).toBeInTheDocument();
    });
  });
});