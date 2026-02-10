import { useState, useEffect } from 'react';
import { api } from '../api/client';
import { useCart } from '../context/CartContext';
import type { Product } from '../types';

interface OrderConfirmationData {
  orderId: string;
  customerEmail?: string;
  total: number;
  items: Array<{
    productId: string;
    productName: string;
    quantity: number;
  }>;
}

export default function CartSidebar() {
  const { cartItems, removeFromCart, updateQuantity, clearCart, getCartTotal, isSidebarOpen, closeSidebar } = useCart();
  const [products, setProducts] = useState<Record<string, Product>>({});
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [placingOrder, setPlacingOrder] = useState(false);
  const [orderMessage, setOrderMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [orderConfirmation, setOrderConfirmation] = useState<OrderConfirmationData | null>(null);

  useEffect(() => {
    if (!isSidebarOpen) return;
    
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
    setLoading(true);
    loadProducts();
  }, [isSidebarOpen]);

  useEffect(() => {
    const body = document.body;
    if (isSidebarOpen) {
      body.style.overflow = 'hidden';
    } else {
      body.style.overflow = '';
    }
    return () => {
      body.style.overflow = '';
    };
  }, [isSidebarOpen]);

  const cartTotal = getCartTotal(products);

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
      const customerEmail = email || undefined;
      const total = getCartTotal(products);
      const orderItems = cartItems.map(item => ({
        productId: item.productId,
        productName: products[item.productId]?.name || 'Unknown Product',
        quantity: item.quantity,
      }));
      setEmail('');
      clearCart();
      setOrderConfirmation({ orderId: order.id, customerEmail, total, items: orderItems });
      setPlacingOrder(false);
    } catch (err) {
      setOrderMessage({ type: 'error', text: err instanceof Error ? err.message : 'Failed to place order' });
      setPlacingOrder(false);
    }
  };

  const handleContinueShopping = () => {
    closeSidebar();
    setOrderConfirmation(null);
  };

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    updateQuantity(productId, newQuantity);
  };

  const handleRemove = (productId: string) => {
    removeFromCart(productId);
  };

  if (!isSidebarOpen) return null;

  return (
    <>
      <div 
        onClick={closeSidebar}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          zIndex: 999,
        }}
      />
      <div style={{
        position: 'fixed',
        top: 0,
        right: 0,
        bottom: 0,
        width: '450px',
        maxWidth: '90vw',
        background: 'white',
        zIndex: 1000,
        boxShadow: '-4px 0 12px rgba(0, 0, 0, 0.15)',
        display: 'flex',
        flexDirection: 'column',
        animation: 'slideIn 0.3s ease-out',
      }}>
        <style>
          {`
            @keyframes slideIn {
              from { transform: translateX(100%); }
              to { transform: translateX(0); }
            }
          `}
        </style>
        
        <div style={{ padding: '1.5rem', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ margin: 0, fontSize: '1.5rem', color: '#1e3a5f' }}>
            {orderConfirmation ? 'Order Confirmation' : 'Your Cart'}
          </h2>
          <button
            onClick={closeSidebar}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '1.5rem',
              cursor: 'pointer',
              padding: '0.25rem',
              color: '#666',
            }}
          >
            ×
          </button>
        </div>
        
        <div style={{ flex: 1, overflow: 'auto', padding: '1.5rem' }}>
          {loading ? (
            <div>Loading cart...</div>
          ) : orderConfirmation ? (
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '60px',
                height: '60px',
                background: '#d4edda',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem',
              }}>
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#155724"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <p style={{ color: '#155724', fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                Order Placed Successfully!
              </p>
              <p style={{ color: '#666', marginBottom: '1.5rem' }}>Thank you for your purchase.</p>
              
              <div style={{
                background: '#f8f9fa',
                borderRadius: '8px',
                padding: '1rem',
                textAlign: 'left',
                marginBottom: '1.5rem',
              }}>
                <div style={{ marginBottom: '0.75rem' }}>
                  <small style={{ color: '#666' }}>Order Number:</small>
                  <p style={{ margin: '0.25rem 0', fontFamily: 'monospace', color: '#1e3a5f' }}>{orderConfirmation.orderId}</p>
                </div>
                {orderConfirmation.customerEmail && (
                  <div style={{ marginBottom: '0.75rem' }}>
                    <small style={{ color: '#666' }}>Email:</small>
                    <p style={{ margin: '0.25rem 0', color: '#1e3a5f' }}>{orderConfirmation.customerEmail}</p>
                  </div>
                )}
                <div>
                  <small style={{ color: '#666' }}>Total:</small>
                  <p style={{ margin: '0.25rem 0', fontSize: '1.25rem', fontWeight: 'bold', color: '#1e3a5f' }}>${orderConfirmation.total.toFixed(2)}</p>
                </div>
              </div>
              
              {orderConfirmation.items && orderConfirmation.items.length > 0 && (
                <div style={{
                  background: '#f8f9fa',
                  borderRadius: '8px',
                  padding: '1rem',
                  marginBottom: '1.5rem',
                }}>
                  <small style={{ color: '#666', display: 'block', marginBottom: '0.5rem' }}>Items:</small>
                  {orderConfirmation.items.map((item) => (
                    <div
                      key={item.productId}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '0.5rem 0',
                        fontSize: '0.9rem',
                      }}
                    >
                      <span>{item.productName}</span>
                      <span style={{ background: '#e9ecef', padding: '0.125rem 0.5rem', borderRadius: '10px', fontSize: '0.8rem' }}>
                        Qty: {item.quantity}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2rem 1rem', color: '#666' }}>
              <p>Your cart is empty</p>
              <button
                onClick={handleContinueShopping}
                style={{
                  marginTop: '1rem',
                  padding: '0.75rem 1.5rem',
                  background: '#1e3a5f',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #ddd' }}>
                    <th style={{ textAlign: 'left', padding: '0.5rem', fontSize: '0.875rem' }}>Product</th>
                    <th style={{ textAlign: 'center', padding: '0.5rem', fontSize: '0.875rem' }}>Qty</th>
                    <th style={{ textAlign: 'right', padding: '0.5rem', fontSize: '0.875rem' }}>Total</th>
                    <th style={{ padding: '0.5rem' }}></th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item) => {
                    const product = products[item.productId];
                    if (!product) return null;
                    const lineTotal = product.price * item.quantity;
                    return (
                      <tr key={item.productId} style={{ borderBottom: '1px solid #eee' }}>
                        <td style={{ padding: '0.75rem 0.5rem' }}>
                          <div style={{ fontSize: '0.9rem', fontWeight: '500' }}>{product.name}</div>
                          <div style={{ fontSize: '0.8rem', color: '#666' }}>${product.price.toFixed(2)}</div>
                        </td>
                        <td style={{ textAlign: 'center', padding: '0.5rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', justifyContent: 'center' }}>
                            <button
                              onClick={() => handleQuantityChange(item.productId, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                              style={{
                                padding: '0.25rem 0.5rem',
                                background: '#e5e7eb',
                                border: '1px solid #ccc',
                                borderRadius: '4px',
                                cursor: item.quantity > 1 ? 'pointer' : 'not-allowed',
                              }}
                            >
                              -
                            </button>
                            <span style={{ minWidth: '1.5rem', textAlign: 'center' }}>{item.quantity}</span>
                            <button
                              onClick={() => handleQuantityChange(item.productId, item.quantity + 1)}
                              style={{
                                padding: '0.25rem 0.5rem',
                                background: '#e5e7eb',
                                border: '1px solid #ccc',
                                borderRadius: '4px',
                                cursor: 'pointer',
                              }}
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td style={{ textAlign: 'right', padding: '0.5rem', fontWeight: '500' }}>${lineTotal.toFixed(2)}</td>
                        <td style={{ padding: '0.5rem' }}>
                          <button
                            onClick={() => handleRemove(item.productId)}
                            style={{
                              padding: '0.25rem 0.5rem',
                              background: '#dc3545',
                              color: 'white',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              fontSize: '0.8rem',
                            }}
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              
              <div style={{ marginTop: '1rem', padding: '1rem 0', borderTop: '2px solid #ddd', fontSize: '1.25rem', fontWeight: 'bold', textAlign: 'right' }}>
                Total: ${cartTotal.toFixed(2)}
              </div>
              
              <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#f5f5f5', borderRadius: '4px' }}>
                <div style={{ marginBottom: '1rem' }}>
                  <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                    Email (optional):
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    style={{ padding: '0.5rem', width: '100%', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc' }}
                  />
                </div>
                <button
                  onClick={handlePlaceOrder}
                  disabled={placingOrder}
                  style={{
                    padding: '0.75rem 1.5rem',
                    fontSize: '1rem',
                    width: '100%',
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
                    marginTop: '0.75rem',
                    padding: '0.75rem',
                    borderRadius: '4px',
                    background: orderMessage.type === 'success' ? '#d4edda' : '#f8d7da',
                    color: orderMessage.type === 'success' ? '#155724' : '#721c24',
                    fontSize: '0.9rem',
                  }}>
                    {orderMessage.text}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
        
        {orderConfirmation && (
          <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid #eee' }}>
            <button
              onClick={handleContinueShopping}
              style={{
                padding: '0.75rem 1.5rem',
                fontSize: '1rem',
                width: '100%',
                background: '#1e3a5f',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}