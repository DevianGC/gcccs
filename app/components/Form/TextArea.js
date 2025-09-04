import { useState } from 'react';
import styles from './Form.module.css';

export default function TextArea({
  label,
  id,
  name,
  value,
  onChange,
  placeholder,
  required = false,
  error,
  rows = 4,
  className = '',
  ...props
}) {
  const [focused, setFocused] = useState(false);
  
  const textareaClasses = [
    styles.textarea,
    error ? styles.error : '',
    focused ? styles.focused : '',
    className
  ].join(' ');

  return (
    <div className={styles.formGroup}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      <textarea
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={textareaClasses}
        rows={rows}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        {...props}
      />
      {error && <div className={styles.errorMessage}>{error}</div>}
    </div>
  );
}