import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.column}>
            <h3 className={styles.title}>GCCCS CareerLink</h3>
            <p className={styles.description}>
              Supporting the career development of Gordon College College of Computer Studies graduates.
            </p>
          </div>
          
          <div className={styles.column}>
            <h4 className={styles.subtitle}>Quick Links</h4>
            <nav className={styles.nav}>
              <Link href="/" className={styles.link}>Home</Link>
              <Link href="/graduate-dashboard" className={styles.link}>Graduate Dashboard</Link>
              <Link href="/career-office" className={styles.link}>Career Office</Link>
              <Link href="/training-events" className={styles.link}>Training & Events</Link>
            </nav>
          </div>
          
          <div className={styles.column}>
            <h4 className={styles.subtitle}>Resources</h4>
            <nav className={styles.nav}>
              <Link href="/resume-tips" className={styles.link}>Resume Tips</Link>
              <Link href="/interview-prep" className={styles.link}>Interview Prep</Link>
              <Link href="/career-guides" className={styles.link}>Career Guides</Link>
              <Link href="/faq" className={styles.link}>FAQ</Link>
            </nav>
          </div>
          
          <div className={styles.column}>
            <h4 className={styles.subtitle}>Contact</h4>
            <address className={styles.address}>
              <p>Gordon College</p>
              <p>College of Computer Studies</p>
              <p>Career Office</p>
              <p>Email: <a href="mailto:careerlink@gordon.edu" className={styles.link}>careerlink@gordon.edu</a></p>
            </address>
          </div>
        </div>
        
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {currentYear} Gordon College College of Computer Studies. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}