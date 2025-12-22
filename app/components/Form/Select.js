'use client';

import { useState, useRef, useEffect } from 'react';
import styles from './Form.module.css';

const Select = ({
  label,
  id,
  name,
  value,
  onChange,
  options = [],
  placeholder = 'Select an option',
  required = false,
  error,
  className = '',
  icon,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const selectRef = useRef(null);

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

  const selectClasses = [
    styles.select,
    error ? styles.errorInput : '',
    isAnimating ? styles.shake : '',
    icon ? styles.hasIcon : '',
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
      <label htmlFor={id} className={labelClasses}>
        {label}{required && <span className={styles.required}>*</span>}
      </label>
      <select
        ref={selectRef}
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className={selectClasses}
        onFocus={handleFocus}
        onBlur={handleBlur}
        {...props}
      >
        <option value="" disabled>{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <div className={`${styles.errorMessage} ${isAnimating ? styles.fadeIn : ''}`}>{error}</div>}
    </div>
  );
};

export default Select;
