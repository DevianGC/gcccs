'use client';

import { useState } from 'react';
import styles from './Auth.module.css';
import Button from '../Button/Button';
import Input from '../Form/Input';

export default function Login({ onClose }) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      // This would connect to Firebase Auth in a real implementation
      console.log('Login attempt with:', formData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Simulate successful login
      localStorage.setItem('user', JSON.stringify({
        email: formData.email,
        role: formData.email.includes('admin') ? 'admin' : 'graduate',
      }));
      
      // Redirect or close modal
      if (onClose) onClose();
      window.location.reload();
    } catch (err) {
      setError('Failed to login. Please check your credentials.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authHeader}>
        <h2>Login to GCCCS CareerLink</h2>
        {onClose && (
          <button className={styles.closeButton} onClick={onClose}>
            &times;
          </button>
        )}
      </div>
      
      {error && <div className={styles.errorMessage}>{error}</div>}
      
      <form onSubmit={handleSubmit} className={styles.authForm}>
        <Input
          label="Email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        
        <Input
          label="Password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        
        <div className={styles.forgotPassword}>
          <a href="#">Forgot password?</a>
        </div>
        
        <Button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </Button>
        
        <div className={styles.authSwitch}>
          Don't have an account? <a href="/register">Register</a>
        </div>
      </form>
    </div>
  );
}