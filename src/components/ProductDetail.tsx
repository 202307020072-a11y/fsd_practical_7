import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import type { Product } from '../types/Product';
import { useCart } from '../context/CartContext';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get<Product>(`https://fakestoreapi.com/products/${id}`);
        setProduct(response.data);
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchProduct();
  }, [id]);

  if (loading) return <div className="spinner"></div>;
  if (!product) return <div style={{ textAlign: 'center', marginTop: '2rem' }}>Product not found</div>;

  return (
    <div className="product-detail-layout glass-panel" style={{ padding: '2rem', border: 'none' }}>
      <div className="product-detail-image-wrapper">
        <img src={product.image} alt={product.title} className="product-detail-image" />
      </div>
      <div className="product-detail-info">
        <span className="product-category" style={{ fontSize: '1rem' }}>{product.category}</span>
        <h1 className="product-detail-title">{product.title}</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span className="product-detail-price">${product.price.toFixed(2)}</span>
          <span style={{ color: 'var(--accent)', background: 'var(--accent-bg)', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.9rem', fontWeight: 'bold' }}>
            ★ {product.rating?.rate} ({product.rating?.count} reviews)
          </span>
        </div>
        <p className="product-description">{product.description}</p>
        <button className="btn-primary" style={{ marginTop: '1rem', padding: '1rem', fontSize: '1.2rem' }} onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;