'use client';

import { useState, useEffect } from 'react';
import styles from './Auth.module.css';
import Button from '../Button/Button';
import Input from '../Form/Input';
import Select from '../Form/Select';

export default function Register({ onClose }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student',
    course: '',
    graduationYear: '',
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formProgress, setFormProgress] = useState(0);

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
    
    // Calculate form progress
    const requiredFields = step === 1 
      ? ['firstName', 'lastName', 'email', 'password', 'confirmPassword']
      : (formData.role === 'student' || formData.role === 'alumni') ? ['course', 'graduationYear'] : [];
      
    const filledFields = requiredFields.filter(field => formData[field].trim() !== '').length;
    const progress = requiredFields.length > 0 ? (filledFields / requiredFields.length) * 100 : 100;
    
    setFormProgress(progress);
  }, [formData, step]);

  const validateStep1 = () => {
    const errors = {};
    
    if (!formData.firstName.trim()) errors.firstName = 'First name is required';
    if (!formData.lastName.trim()) errors.lastName = 'Last name is required';
    
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    
    if (!formData.password) {
      errors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }
    
    if (!formData.confirmPassword) {
      errors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
    
    return errors;
  };

  const validateStep2 = () => {
    const errors = {};
    
    if (formData.role === 'student' || formData.role === 'alumni') {
      if (!formData.course.trim()) errors.course = 'Course is required';
      if (!formData.graduationYear.trim()) errors.graduationYear = 'Graduation year is required';
    }
    
    return errors;
  };

  const handleNextStep = () => {
    const validationErrors = validateStep1();
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      return;
    }
    setError('');
    setFieldErrors({});
    setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationErrors = validateStep2();
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      return;
    }
    
    setLoading(true);
    setError('');
    setFieldErrors({});
    
    try {
      // This would connect to Firebase Auth in a real implementation
      console.log('Registration with:', formData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simulate successful registration
      localStorage.setItem('user', JSON.stringify({
        email: formData.email,
        firstName: formData.firstName,
        lastName: formData.lastName,
        role: formData.role,
      }));
      
      // Redirect or close modal
      if (onClose) onClose();
      window.location.href = '/graduate-dashboard';
    } catch (err) {
      setError('Registration failed. Please try again.');
      console.error('Registration error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authHeader}>
        <h2>Create an Account</h2>
        {onClose && (
          <button className={styles.closeButton} onClick={onClose}>
            &times;
          </button>
        )}
      </div>
      
      {error && <div className={styles.errorMessage}>{error}</div>}
      
      <form onSubmit={handleSubmit} className={styles.authForm} style={{maxHeight: 'calc(100vh - 120px)', overflowY: 'auto'}}>
        <div className={styles.formProgress}>
          <div 
            className={styles.formProgressBar} 
            style={{ width: `${formProgress}%` }}
            aria-valuenow={formProgress}
            aria-valuemin="0"
            aria-valuemax="100"
          ></div>
        </div>
        
        <div className={styles.formSteps}>
        <div className={`${styles.formStep} ${step === 1 ? styles.active : styles.completed}`}>1</div>
        <div className={styles.formStepConnector}></div>
        <div className={`${styles.formStep} ${step === 2 ? styles.active : ''}`}>2</div>
      </div>
        
        {step === 1 ? (
          <>
            <div className={styles.formRow}>
              <Input
                label="First Name"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                error={fieldErrors.firstName}
                placeholder="John"
                required
              />
              
              <Input
                label="Last Name"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                error={fieldErrors.lastName}
                placeholder="Doe"
                required
              />
            </div>
            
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
                placeholder="Create a strong password"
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
            
            <div className={styles.passwordField}>
              <Input
                label="Confirm Password"
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                error={fieldErrors.confirmPassword}
                placeholder="Confirm your password"
                required
              />
              <button 
                type="button" 
                className={styles.passwordToggle}
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
              >
                {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
            
            <Select
              label="I am a"
              name="role"
              value={formData.role}
              onChange={handleChange}
              options={[
                { value: 'student', label: 'Student' },
                { value: 'alumni', label: 'Alumni' },
              ]}
              required
            />
            
            <Button type="button" onClick={handleNextStep} size="large">
              Continue to Step 2
            </Button>
          </>
        ) : (
          <>
            {(formData.role === 'student' || formData.role === 'alumni') && (
              <>
                <Input
                  label="Course / Program"
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  error={fieldErrors.course}
                  placeholder="e.g., Computer Science"
                  required
                />
                
                <Input
                  label="Graduation Year"
                  name="graduationYear"
                  value={formData.graduationYear}
                  onChange={handleChange}
                  error={fieldErrors.graduationYear}
                  placeholder="e.g., 2023"
                  required
                />
              </>
            )}
            
            <div className={styles.formActions}>
              <Button 
                type="button" 
                variant="secondary" 
                onClick={() => setStep(1)}
                size="large"
              >
                Back to Step 1
              </Button>
              
              <Button type="submit" disabled={loading} size="large">
                {loading ? (
                  <>
                    <span className={styles.loadingSpinner}></span>
                    Creating Account...
                  </>
                ) : 'Complete Registration'}
              </Button>
            </div>
          </>
        )}
        
        {step === 1 && (
          <div className={styles.authSwitch}>
            Already have an account? <a href="/login">Login</a>
          </div>
        )}
      </form>
    </div>
  );
}