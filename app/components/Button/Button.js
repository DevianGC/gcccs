'use client';

import Link from 'next/link';
import styles from './Button.module.css';

export default function Button({
  children,
  variant = 'primary',
  size = 'medium',
  href,
  onClick,
  type = 'button',
  disabled = false,
  loading = false,
  className = '',
  ...props
}) {
  const buttonClasses = [
    styles.button,
    styles[variant],
    styles[size],
    disabled || loading ? styles.disabled : '',
    loading ? styles.loading : '',
    className
  ].join(' ').trim();

  const content = (
    <>
      {loading && (
        <span className={styles.spinner}></span>
      )}
      <span className={loading ? styles.hiddenText : ''}>
        {children}
      </span>
    </>
  );

  // If href is provided and not loading/disabled, render as a Link
  if (href && !loading && !disabled) {
    return (
      <Link href={href} className={buttonClasses} {...props}>
        {content}
      </Link>
    );
  }

  // Otherwise render as a button
  return (
    <button
      type={type}
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled || loading}
      {...props}
    >
      {content}
    </button>
  );
}