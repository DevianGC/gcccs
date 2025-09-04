import Image from "next/image";
import styles from "./page.module.css";
import Button from "./components/Button/Button";

export default function Home() {
  return (
    <div className={styles.homePage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Welcome to GCCCS CareerLink</h1>
            <p className={styles.heroSubtitle}>
              Connecting Gordon College Computer Studies graduates with career opportunities
            </p>
            <div className={styles.heroCtas}>
              <Button href="/login" size="large">Login</Button>
              <Button href="/register" variant="secondary" size="large">Register</Button>
            </div>
          </div>
          <div className={styles.heroImage}>
            <Image 
              src="/favicon.png" 
              alt="Career connections" 
              width={400} 
              height={400}
              priority
            />
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className={styles.mission}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Our Mission</h2>
          <p className={styles.missionText}>
            GCCCS CareerLink is dedicated to supporting the career development and placement of Gordon College College of Computer Studies graduates. We connect talented alumni with industry opportunities, provide career guidance, and facilitate professional growth through training and networking events.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>How We Help</h2>
          <div className={styles.featureGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <Image src="/file.svg" alt="Resume icon" width={40} height={40} />
              </div>
              <h3 className={styles.featureTitle}>Resume Building</h3>
              <p className={styles.featureText}>
                Create and refine your professional resume with our expert guidance and templates.
              </p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <Image src="/window.svg" alt="Job icon" width={40} height={40} />
              </div>
              <h3 className={styles.featureTitle}>Job Matching</h3>
              <p className={styles.featureText}>
                Get matched with job opportunities that align with your skills and career goals.
              </p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <Image src="/globe.svg" alt="Training icon" width={40} height={40} />
              </div>
              <h3 className={styles.featureTitle}>Training & Events</h3>
              <p className={styles.featureText}>
                Participate in workshops, seminars, and networking events to enhance your skills.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.container}>
          <h2 className={styles.ctaTitle}>Ready to Advance Your Career?</h2>
          <p className={styles.ctaText}>
            Join GCCCS CareerLink today and take the next step in your professional journey.
          </p>
          <div className={styles.ctaButtons}>
            <Button href="/register" size="large">Get Started</Button>
            <Button href="/training-events" variant="secondary" size="large">View Upcoming Events</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
