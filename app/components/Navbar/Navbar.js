'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';
import { useAuth } from '../../context/AuthContext';
import Logout from '../Auth/Logout';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, isAuthenticated } = useAuth();
  const pathname = usePathname();
  
  // Check if current page is login or register
  const isAuthPage = pathname === '/login' || pathname === '/register';

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          GCCCS CareerLink
        </Link>

        <button 
          className={styles.menuButton} 
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          <span className={styles.menuIcon}></span>
        </button>

        <div className={`${styles.menu} ${isMenuOpen ? styles.menuOpen : ''}`}>
          {isAuthPage ? (
            <Link href="/" className={`${styles.menuItem} ${styles.returnHome}`}>
              <span className={styles.returnIcon}>←</span> Return to Home
            </Link>
          ) : (
            <Link href="/" className={styles.menuItem}>Home</Link>
          )}
          
          {/* Only show these menu items if not on login/register pages */}
          {!isAuthPage && (
            <>
              {isAuthenticated && user?.role === 'graduate' && (
                <Link href="/graduate-dashboard" className={styles.menuItem}>Graduate Dashboard</Link>
              )}
              {isAuthenticated && (user?.role === 'admin' || user?.role === 'employer') && (
                <Link href="/career-office" className={styles.menuItem}>Career Office</Link>
              )}
              <Link href="/training-events" className={styles.menuItem}>Training & Events</Link>
            </>
          )}
          
          <div className={styles.authButtons}>
            {!isAuthenticated ? (
              <>
                {/* Only show login/register buttons if not already on those pages */}
                {!isAuthPage && (
                  <>
                    <Link href="/login" className={styles.loginButton}>Login</Link>
                    <Link href="/register" className={styles.registerButton}>Register</Link>
                  </>
                )}
              </>
            ) : (
              <>
                {/* Only show welcome text and logout if not on login/register pages */}
                {!isAuthPage && (
                  <>
                    <span className={styles.welcomeText}>Welcome, {user?.firstName || user?.email}</span>
                    <Logout />
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}