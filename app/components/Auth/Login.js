'use client';

import { useState, useEffect } from 'react';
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
  const [fieldErrors, setFieldErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    
    // Clear field-specific error when user types
    if (fieldErrors[name]) {
      setFieldErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };
  
  // Clear general error when form data changes
  useEffect(() => {
    if (error) setError('');
  }, [formData]);

  const validateForm = () => {
    const errors = {};
    
    if (!formData.email) {
      errors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    
    if (!formData.password) {
      errors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }
    
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      return;
    }
    
    setLoading(true);
    setError('');
    setFieldErrors({});
    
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
          error={fieldErrors.email}
          placeholder="your.email@example.com"
          required
        />
        
        <div className={styles.passwordField}>
          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            name="password"
            value={formData.password}
            onChange={handleChange}
            error={fieldErrors.password}
            placeholder="Your password"
            required
          />
          <button 
            type="button" 
            className={styles.passwordToggle}
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? '👁️' : '👁️‍🗨️'}
          </button>
        </div>
        
        <div className={styles.formOptions}>
          <label className={styles.checkbox}>
            <input 
              type="checkbox" 
              className={styles.checkboxInput} 
              checked={rememberMe}
              onChange={() => setRememberMe(!rememberMe)}
            />
            Remember me
          </label>
          
          <div className={styles.forgotPassword}>
            <a href="#">Forgot password?</a>
          </div>
        </div>
        
        <Button type="submit" disabled={loading} size="large">
          {loading ? (
            <>
              <span className={styles.loadingSpinner}></span>
              Logging in...
            </>
          ) : 'Login'}
        </Button>
        
        <div className={styles.authSwitch}>
          Don't have an account? <a href="/register">Register</a>
        </div>
      </form>
    </div>
  );
}