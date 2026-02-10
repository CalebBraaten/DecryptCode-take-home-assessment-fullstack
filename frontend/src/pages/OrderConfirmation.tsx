import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
}

interface OrderConfirmationProps {
  orderId: string;
  customerEmail?: string;
  total: number;
  items: OrderItem[];
}

export default function OrderConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const orderData = location.state as OrderConfirmationProps;
  useCart();

  if (!orderData) {
    navigate('/products');
    return null;
  }

  const { orderId, customerEmail, total, items } = orderData;

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem 1rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{
          width: '80px',
          height: '80px',
          background: '#d4edda',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.5rem',
        }}>
          <svg
            width="40"
            height="40"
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
        <h1 style={{ color: '#1e3a5f', marginBottom: '0.5rem' }}>Order Placed Successfully!</h1>
        <p style={{ color: '#666', fontSize: '1.125rem' }}>Thank you for your purchase.</p>
      </div>

      <div style={{
        background: '#f8f9fa',
        borderRadius: '8px',
        padding: '1.5rem',
        marginBottom: '2rem',
      }}>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: '#1e3a5f' }}>Order Details</h2>
        
        <div style={{ marginBottom: '1rem' }}>
          <strong style={{ display: 'block', color: '#666', marginBottom: '0.25rem', fontSize: '0.875rem' }}>
            Order Number:
          </strong>
          <p style={{ fontSize: '1.125rem', fontFamily: 'monospace', color: '#1e3a5f' }}>{orderId}</p>
        </div>

        {customerEmail && (
          <div style={{ marginBottom: '1rem' }}>
            <strong style={{ display: 'block', color: '#666', marginBottom: '0.25rem', fontSize: '0.875rem' }}>
              Confirmation Sent To:
            </strong>
            <p style={{ fontSize: '1rem', color: '#1e3a5f' }}>{customerEmail}</p>
          </div>
        )}

        <div style={{ marginBottom: '1rem' }}>
          <strong style={{ display: 'block', color: '#666', marginBottom: '0.25rem', fontSize: '0.875rem' }}>
            Total Paid:
          </strong>
          <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1e3a5f' }}>${total.toFixed(2)}</p>
        </div>
      </div>

      {items && items.length > 0 && (
        <div style={{
          background: '#f8f9fa',
          borderRadius: '8px',
          padding: '1.5rem',
          marginBottom: '2rem',
        }}>
          <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem', color: '#1e3a5f' }}>Items Purchased</h3>
          <div style={{
            maxHeight: '200px',
            overflowY: 'auto',
            border: '1px solid #e9ecef',
            borderRadius: '4px',
            background: 'white',
          }}>
            {items.map((item) => (
              <div
                key={item.productId}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0.75rem 1rem',
                  borderBottom: '1px solid #e9ecef',
                }}
              >
                <span style={{ color: '#1e3a5f', fontSize: '0.95rem' }}>{item.productName}</span>
                <span style={{
                  background: '#e9ecef',
                  color: '#495057',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '12px',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                }}>
                  Qty: {item.quantity}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <Link
          to="/products"
          style={{
            padding: '0.75rem 2rem',
            background: '#1e3a5f',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '4px',
            fontSize: '1rem',
          }}
        >
          Continue Shopping
        </Link>
        <Link
          to="/cart"
          style={{
            padding: '0.75rem 2rem',
            background: 'transparent',
            color: '#1e3a5f',
            border: '1px solid #1e3a5f',
            textDecoration: 'none',
            borderRadius: '4px',
            fontSize: '1rem',
          }}
        >
          View Cart
        </Link>
      </div>

      <div style={{ marginTop: '2rem', textAlign: 'center', color: '#999', fontSize: '0.875rem' }}>
        <p>A confirmation email has been sent to your email address with your order details.</p>
      </div>
    </div>
  );
}