'use client';

import { useState, useRef, useEffect } from 'react';
import styles from './Form.module.css';

const Input = ({
  label,
  type = 'text',
  id,
  name,
  value,
  onChange,
  placeholder = '',
  required = false,
  error,
  className = '',
  icon,
  rightElement,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const inputRef = useRef(null);

  // Handle error animation
  useEffect(() => {
    if (error) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 820);
      return () => clearTimeout(timer);
    }
  }, [error]);

  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => setIsFocused(false);

  const labelClasses = [
    styles.label,
    isFocused ? styles.focused : '',
    error ? styles.errorLabel : '',
    value ? styles.hasValue : ''
  ].join(' ').trim();

  const inputClasses = [
    styles.input,
    error ? styles.errorInput : '',
    isAnimating ? styles.shake : '',
    icon ? styles.hasIcon : '',
    rightElement ? styles.hasRightElement : '',
    className
  ].join(' ').trim();

  const formGroupClasses = [
    styles.formGroup,
    isFocused ? styles.formGroupFocused : '',
    error ? styles.formGroupError : ''
  ].join(' ').trim();

  return (
    <div className={formGroupClasses}>
      {icon && <div className={styles.inputIcon}>{icon}</div>}
      {label && (
        <label htmlFor={id} className={labelClasses}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      <input
        ref={inputRef}
        type={type}
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className={inputClasses}
        placeholder={isFocused ? placeholder : placeholder}
        required={required}
        {...props}
      />
      {rightElement && <div className={styles.rightElement}>{rightElement}</div>}
      {error && <div className={`${styles.errorMessage} ${isAnimating ? styles.fadeIn : ''}`}>{error}</div>}
    </div>
  );
};

export default Input;