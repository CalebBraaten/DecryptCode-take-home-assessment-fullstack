import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import OrderConfirmation from '../OrderConfirmation';

vi.mock('../../context/CartContext', () => ({
  CartProvider: ({ children }: { children: React.ReactNode }) => children,
  useCart: () => ({
    getCartItemsCount: () => 0,
  }),
}));

describe('OrderConfirmation', () => {
  it('redirects to products when no order data is present', () => {
    render(
      <MemoryRouter initialEntries={['/order/confirmation']}>
        <OrderConfirmation />
      </MemoryRouter>
    );
    expect(screen.queryByText(/Order Placed Successfully!/i)).not.toBeInTheDocument();
  });

  

  it('displays order ID, customer email, and total correctly when order data is present', async () => {
    const orderData = {
      orderId: 'order-456',
      customerEmail: 'customer@test.com',
      total: 149.50,
      items: [
        { productId: 'prod1', productName: 'Wireless Headphones', quantity: 2 },
        { productId: 'prod2', productName: 'Cotton T-Shirt', quantity: 1 },
      ],
    };

    render(
      <MemoryRouter initialEntries={[{ pathname: '/order/confirmation', state: orderData }]}>
        <OrderConfirmation />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Order Placed Successfully!/i)).toBeInTheDocument();
      expect(screen.getByText(/order-456/i)).toBeInTheDocument();
      expect(screen.getByText(/customer@test.com/i)).toBeInTheDocument();
      expect(screen.getByText(/\$149\.50/i)).toBeInTheDocument();
      expect(screen.getByText(/Wireless Headphones/i)).toBeInTheDocument();
      expect(screen.getByText(/Cotton T-Shirt/i)).toBeInTheDocument();
      expect(screen.getByText(/Qty: 2/i)).toBeInTheDocument();
      expect(screen.getByText(/Qty: 1/i)).toBeInTheDocument();
    });
  });

  it('displays order ID and total when email is not provided', async () => {
    const orderData = {
      orderId: 'order-789',
      customerEmail: undefined,
      total: 99.99,
      items: [
        { productId: 'prod1', productName: 'Wireless Headphones', quantity: 1 },
      ],
    };

    render(
      <MemoryRouter initialEntries={[{ pathname: '/order/confirmation', state: orderData }]}>
        <OrderConfirmation />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Order Placed Successfully!/i)).toBeInTheDocument();
      expect(screen.getByText(/order-789/i)).toBeInTheDocument();
      expect(screen.queryByText(/Confirmation Sent To:/i)).not.toBeInTheDocument();
      expect(screen.getByText(/\$99\.99/i)).toBeInTheDocument();
    });
  });

  it('renders Continue Shopping and View Cart buttons', async () => {
    const orderData = {
      orderId: 'order-999',
      customerEmail: 'shopper@example.com',
      total: 499.95,
      items: [
        { productId: 'prod1', productName: 'Wireless Headphones', quantity: 3 },
      ],
    };

    render(
      <MemoryRouter initialEntries={[{ pathname: '/order/confirmation', state: orderData }]}>
        <OrderConfirmation />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole('link', { name: /Continue Shopping/i })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /View Cart/i })).toBeInTheDocument();
    });
  });
});