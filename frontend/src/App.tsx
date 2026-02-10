import { Routes, Route, Link } from 'react-router-dom';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import CartSidebar from './components/CartSidebar';
import { useCart } from './context/CartContext';

export default function App() {
  const { getCartItemsCount, openSidebar } = useCart();
  const cartItemsCount = getCartItemsCount();

  return (
    <>
      <header style={headerStyle}>
        <Link to="/" style={logoStyle}>DecryptCode Shop</Link>
        <nav style={navStyle}>
          <button 
            onClick={openSidebar}
            style={cartButtonStyle}
          >
            Cart {cartItemsCount > 0 && `(${cartItemsCount})`}
          </button>
        </nav>
      </header>
      <main style={mainStyle}>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/:id" element={<ProductDetail />} />
        </Routes>
      </main>
      <CartSidebar />
    </>
  );
}

const headerStyle: React.CSSProperties = {
  padding: '1rem 2rem',
  background: '#1e3a5f',
  color: '#fff',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

const logoStyle: React.CSSProperties = { color: '#fff', fontWeight: 'bold', fontSize: '1.25rem', textDecoration: 'none' };
const navStyle: React.CSSProperties = { display: 'flex', gap: '1.5rem', alignItems: 'center' };
const cartButtonStyle: React.CSSProperties = {
  background: 'transparent',
  color: '#fff',
  border: 'none',
  cursor: 'pointer',
  fontSize: '1rem',
  padding: '0',
  textDecoration: 'none',
};
const mainStyle: React.CSSProperties = { padding: '2rem', maxWidth: 1200, margin: '0 auto' };
