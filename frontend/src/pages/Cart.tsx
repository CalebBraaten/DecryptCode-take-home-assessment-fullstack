import { useState, useEffect } from 'react';
import { api } from '../api/client';
import type { Product, Order } from '../types';

interface CartItem {
  productId: string;
  quantity: number;
}

export default function Cart() {
  const [cartItems] = useState<CartItem[]>([
    { productId: 'prod1', quantity: 2 },
    { productId: 'prod13', quantity: 1 },
  ]);
  const [products, setProducts] = useState<Record<string, Product>>({});
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [placingOrder, setPlacingOrder] = useState(false);
  const [orderMessage, setOrderMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  useEffect(() => {
    async function loadProducts() {
      try {
        const allProducts = await api.getProducts();
        const productMap: Record<string, Product> = {};
        allProducts.forEach(p => {
          productMap[p.id] = p;
        });
        setProducts(productMap);
      } catch (err) {
        console.error('Failed to load products:', err);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  const cartTotal = cartItems.reduce((total, item) => {
    const product = products[item.productId];
    if (!product) return total;
    return total + (product.price * item.quantity);
  }, 0);

  const handlePlaceOrder = async () => {
    setPlacingOrder(true);
    setOrderMessage(null);
    try {
      const order = await api.createOrder({
        customerEmail: email || undefined,
        items: cartItems.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
      });
      setOrderMessage({ type: 'success', text: `Order placed successfully! Order ID: ${order.id}` });
      setEmail('');
    } catch (err) {
      setOrderMessage({ type: 'error', text: err instanceof Error ? err.message : 'Failed to place order' });
    } finally {
      setPlacingOrder(false);
    }
  };

  if (loading) return <div>Loading cart...</div>;

  return (
    <div>
      <h1>Cart</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #ddd' }}>
                <th style={{ textAlign: 'left', padding: '0.75rem' }}>Product</th>
                <th style={{ textAlign: 'center', padding: '0.75rem' }}>Quantity</th>
                <th style={{ textAlign: 'right', padding: '0.75rem' }}>Unit Price</th>
                <th style={{ textAlign: 'right', padding: '0.75rem' }}>Line Total</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => {
                const product = products[item.productId];
                if (!product) return null;
                const lineTotal = product.price * item.quantity;
                return (
                  <tr key={item.productId} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '0.75rem' }}>{product.name}</td>
                    <td style={{ textAlign: 'center', padding: '0.75rem' }}>{item.quantity}</td>
                    <td style={{ textAlign: 'right', padding: '0.75rem' }}>${product.price.toFixed(2)}</td>
                    <td style={{ textAlign: 'right', padding: '0.75rem' }}>${lineTotal.toFixed(2)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div style={{ marginTop: '1rem', fontSize: '1.25rem', fontWeight: 'bold', textAlign: 'right' }}>
            Total: ${cartTotal.toFixed(2)}
          </div>
          <div style={{ marginTop: '2rem', padding: '1rem', background: '#f5f5f5', borderRadius: '4px' }}>
            <div style={{ marginBottom: '1rem' }}>
              <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem' }}>
                Email (optional):
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                style={{ padding: '0.5rem', width: '300px', borderRadius: '4px', border: '1px solid #ccc' }}
              />
            </div>
            <button
              onClick={handlePlaceOrder}
              disabled={placingOrder}
              style={{
                padding: '0.75rem 1.5rem',
                fontSize: '1rem',
                background: '#1e3a5f',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: placingOrder ? 'not-allowed' : 'pointer',
                opacity: placingOrder ? 0.6 : 1,
              }}
            >
              {placingOrder ? 'Placing order...' : 'Place Order'}
            </button>
            {orderMessage && (
              <div style={{
                marginTop: '1rem',
                padding: '0.75rem',
                borderRadius: '4px',
                background: orderMessage.type === 'success' ? '#d4edda' : '#f8d7da',
                color: orderMessage.type === 'success' ? '#155724' : '#721c24',
              }}>
                {orderMessage.text}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
