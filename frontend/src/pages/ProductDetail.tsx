import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { api } from '../api/client';
import type { Product } from '../types';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      setError('Product ID is required');
      return;
    }

    async function loadProduct() {
      try {
        const data = await api.getProduct(id);
        setProduct(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load product');
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [id]);

  if (loading) return <div>Loading product...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!product) return <div>Product not found</div>;

  return (
    <div>
      <h1>{product.name}</h1>
      <p style={{ fontSize: '1.5rem', color: '#1e3a5f' }}>${product.price.toFixed(2)}</p>
      <p style={{ margin: '1rem 0', lineHeight: '1.6' }}>{product.description}</p>
      <div style={{ margin: '1rem 0' }}>
        <strong>In Stock:</strong> {product.inStock ? 'Yes' : 'No'}
      </div>
      {product.tags && product.tags.length > 0 && (
        <div style={{ margin: '1rem 0' }}>
          <strong>Tags:</strong>{' '}
          {product.tags.map((tag, index) => (
            <span key={index} style={{ display: 'inline-block', background: '#e5e7eb', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', margin: '0.25rem' }}>
              {tag}
            </span>
          ))}
        </div>
      )}
      <div style={{ margin: '1. 0', color: '#666' }}>
        <small>Product ID: {product.id}</small>
      </div>
    </div>
  );
}
