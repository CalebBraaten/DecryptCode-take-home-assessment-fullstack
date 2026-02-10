import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import OrderConfirmation from '../OrderConfirmation';

vi.mock('../../context/CartContext', () => ({
  CartProvider: ({ children }: { children: React.ReactNode }) => children,
  useCart: () => ({
    getCartItemsCount: () => 0,
  }),
}));

describe('OrderConfirmation', () => {
  it('redirects to home page (renders nothing)', () => {
    render(
      <MemoryRouter initialEntries={['/order/confirmation']}>
        <OrderConfirmation />
      </MemoryRouter>
    );
    expect(screen.queryByText(/Order Placed Successfully!/i)).not.toBeInTheDocument();
  });

  it('redirects to home page even when order data is present', () => {
    const orderData = {
      orderId: 'order-456',
      customerEmail: 'customer@test.com',
      total: 149.50,
      items: [
        { productId: 'prod1', productName: 'Wireless Headphones', quantity: 2 },
      ],
    };

    render(
      <MemoryRouter initialEntries={[{ pathname: '/order/confirmation', state: orderData }]}>
        <OrderConfirmation />
      </MemoryRouter>
    );
    expect(screen.queryByText(/Order Placed Successfully!/i)).not.toBeInTheDocument();
  });
});