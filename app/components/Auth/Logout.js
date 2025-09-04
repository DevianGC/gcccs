'use client';

import { useEffect } from 'react';
import Button from '../Button/Button';

export default function Logout({ onLogout }) {
  const handleLogout = () => {
    // This would connect to Firebase Auth in a real implementation
    console.log('Logging out');
    
    // Clear local storage
    localStorage.removeItem('user');
    
    // Trigger callback if provided
    if (onLogout) onLogout();
    
    // Redirect to home page
    window.location.href = '/';
  };

  return (
    <Button 
      variant="secondary" 
      size="small" 
      onClick={handleLogout}
    >
      Logout
    </Button>
  );
}