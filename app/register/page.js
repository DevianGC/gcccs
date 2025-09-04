'use client';

import Register from '../components/Auth/Register';
import styles from './page.module.css';

export default function RegisterPage() {
  return (
    <div className={styles.container}>
      <Register />
    </div>
  );
}