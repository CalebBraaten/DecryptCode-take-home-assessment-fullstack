import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../api/client';
import { useCart } from '../context/CartContext';
import type { Product, Category } from '../types';

export default function ProductList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const selectedCategory = searchParams.get('category') || '';
  const sortBy = (searchParams.get('sort') as 'name' | 'price-asc' | 'price-desc') || 'name';
  const { addToCart } = useCart();

  useEffect(() => {
    async function loadData() {
      try {
        const [productsData, categoriesData] = await Promise.all([
          api.getProducts(),
          api.getCategories(),
        ]);
        setProducts(productsData);
        setCategories(categoriesData);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load products');
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const filteredProducts = products.filter(product => {
    if (!selectedCategory) return true;
    return product.categoryId === selectedCategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'name':
      default:
        return a.name.localeCompare(b.name);
    }
  });

  if (loading) return <div>Loading products...</div>;
  if (error) return <div>Error: {error}</div>;

  const handleQuickAdd = (productId: string) => {
    addToCart(productId, 1);
  };

  return (
    <div>
      <h1>Products</h1>
      <div style={{ marginBottom: '1.5rem', padding: '1rem', background: '#f5f5f5', borderRadius: '4px' }}>
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="category" style={{ marginRight: '0.5rem' }}>Filter by category:</label>
          <select 
            id="category" 
            value={selectedCategory} 
            onChange={(e) => {
              const newParams = new URLSearchParams(searchParams);
              if (e.target.value) {
                newParams.set('category', e.target.value);
              } else {
                newParams.delete('category');
              }
              setSearchParams(newParams);
            }}
            style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
          >
            <option value="">All categories</option>
            {categories.map(category => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="sort" style={{ marginRight: '0.5rem' }}>Sort by:</label>
          <select 
            id="sort" 
            value={sortBy} 
            onChange={(e) => {
              const newParams = new URLSearchParams(searchParams);
              newParams.set('sort', e.target.value);
              setSearchParams(newParams);
            }}
            style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
          >
            <option value="name">Name</option>
            <option value="price-asc">Price (Low to High)</option>
            <option value="price-desc">Price (High to Low)</option>
          </select>
        </div>
      </div>
      {sortedProducts.length === 0 ? (
        <p>No products found</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem', padding: 0 }}>
          {sortedProducts.map((product) => (
            <div key={product.id} style={{ padding: '1.5rem', border: '1px solid #ddd', borderRadius: '8px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <Link to={`/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <h2 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem' }}>{product.name}</h2>
                  <p style={{ margin: 0, color: '#666', fontSize: '0.95rem' }}>${product.price.toFixed(2)}</p>
                </Link>
              </div>
              <button
                onClick={() => handleQuickAdd(product.id)}
                disabled={!product.inStock}
                style={{
                  padding: '0.6rem 1rem',
                  background: product.inStock ? '#1e3a5f' : '#ccc',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: product.inStock ? 'pointer' : 'not-allowed',
                  marginTop: '1rem',
                }}
              >
                {product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
