'use client';

import { useState } from 'react';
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
    role: 'graduate',
    course: '',
    graduationYear: '',
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validateStep1 = () => {
    if (!formData.firstName.trim()) return 'First name is required';
    if (!formData.lastName.trim()) return 'Last name is required';
    if (!formData.email.trim()) return 'Email is required';
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) return 'Invalid email format';
    if (!formData.password) return 'Password is required';
    if (formData.password.length < 6) return 'Password must be at least 6 characters';
    if (formData.password !== formData.confirmPassword) return 'Passwords do not match';
    return null;
  };

  const validateStep2 = () => {
    if (formData.role === 'graduate') {
      if (!formData.course.trim()) return 'Course is required';
      if (!formData.graduationYear.trim()) return 'Graduation year is required';
    }
    return null;
  };

  const handleNextStep = () => {
    const error = validateStep1();
    if (error) {
      setError(error);
      return;
    }
    setError('');
    setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const error = validateStep2();
    if (error) {
      setError(error);
      return;
    }
    
    setLoading(true);
    setError('');
    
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
      window.location.href = formData.role === 'graduate' ? '/graduate-dashboard' : '/career-office';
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
      
      <form onSubmit={handleSubmit} className={styles.authForm}>
        {step === 1 ? (
          <>
            <div className={styles.formRow}>
              <Input
                label="First Name"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
              
              <Input
                label="Last Name"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>
            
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
            
            <Input
              label="Confirm Password"
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
            
            <Select
              label="I am a"
              name="role"
              value={formData.role}
              onChange={handleChange}
              options={[
                { value: 'graduate', label: 'Graduate / Student' },
                { value: 'employer', label: 'Employer / Career Office' },
              ]}
              required
            />
            
            <Button type="button" onClick={handleNextStep}>
              Next
            </Button>
          </>
        ) : (
          <>
            {formData.role === 'graduate' && (
              <>
                <Input
                  label="Course / Program"
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  required
                />
                
                <Input
                  label="Graduation Year"
                  name="graduationYear"
                  value={formData.graduationYear}
                  onChange={handleChange}
                  required
                />
              </>
            )}
            
            <div className={styles.formActions}>
              <Button 
                type="button" 
                variant="secondary" 
                onClick={() => setStep(1)}
              >
                Back
              </Button>
              
              <Button type="submit" disabled={loading}>
                {loading ? 'Creating Account...' : 'Register'}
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