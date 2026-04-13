import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Checkout: React.FC = () => {
  const { total, clearCart } = useCart();
  const [form, setForm] = useState({ name: '', email: '', address: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Mock API call
      // await axios.post('/api/checkout', { items, total, ...form });
      alert('Order placed successfully! Thank you for shopping with us.');
      clearCart();
      navigate('/');
    } catch (error) {
      console.error('Error placing order:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  if (total === 0) {
    return (
      <div className="checkout-wrapper" style={{ textAlign: 'center', marginTop: '4rem' }}>
        <h2>Your cart is empty</h2>
        <button className="btn-primary" style={{ marginTop: '1rem' }} onClick={() => navigate('/')}>Return to Shop</button>
      </div>
    );
  }

  return (
    <div className="checkout-wrapper">
      <h1 style={{ marginBottom: '2rem', textAlign: 'center' }}>Secure Checkout</h1>
      <form className="checkout-form glass-panel" onSubmit={handleSubmit}>
        <div style={{ paddingBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.5rem' }}>Order Total: <span style={{ color: 'var(--accent)' }}>${total.toFixed(2)}</span></h2>
        </div>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input id="name" name="name" placeholder="John Doe" value={form.name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input id="email" name="email" type="email" placeholder="john@example.com" value={form.email} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="address">Shipping Address</label>
          <input id="address" name="address" placeholder="123 Main St, City, Country" value={form.address} onChange={handleChange} required />
        </div>
        <button type="submit" className="btn-primary" style={{ marginTop: '1rem', fontSize: '1.1rem', padding: '1rem' }}>
          Complete Purchase
        </button>
      </form>
    </div>
  );
};

export default Checkout;