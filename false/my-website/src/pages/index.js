import React, { useState, useEffect, useRef } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useAuth } from '../components/AuthProvider/AuthProvider';
import styles from './modern-home.module.css';

// Animated Counter Component
function StatCounter({ target, suffix = '', delay = 0, label }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2500;
    const steps = 80;
    const increment = target / steps;
    const stepDuration = duration / steps;

    let current = 0;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        current += increment;
        if (current >= target) {
          setCount(target);
          clearInterval(interval);
        } else {
          setCount(Math.floor(current));
        }
      }, stepDuration);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timer);
  }, [isVisible, target, delay]);

  return (
    <div ref={ref} className={styles.statBox}>
      <div className={styles.statNumber}>
        <span className={styles.statCounterValue}>{count}</span>{suffix}
      </div>
      <div className={styles.statLabel}>{label}</div>
    </div>
  );
}

function StatCounter24_7({ delay = 0 }) {
  const [isVisible, setIsVisible] = useState(false);
  const [display, setDisplay] = useState('0/0');
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const timer = setTimeout(() => {
      // Animate counting to 24/7
      let hours = 0;
      let days = 0;
      const interval = setInterval(() => {
        hours += 2;
        if (hours >= 24) {
          hours = 24;
          days = 7;
          setDisplay('24/7');
          clearInterval(interval);
        } else {
          setDisplay(`${hours}/7`);
        }
      }, 80);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timer);
  }, [isVisible, delay]);

  return (
    <div ref={ref} className={styles.statBox}>
      <div className={styles.statNumber}>
        <span className={styles.statCounterValue}>{display}</span>
      </div>
      <div className={styles.statLabel}>AI Assistance</div>
    </div>
  );
}

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  const { user, isLoaded, isSignedIn } = useAuth();

  return (
    <header className={styles.heroBanner}>
      <div className={styles.heroContainer}>
        <div className={styles.heroContent}>
          <div className={styles.geometricShape1}></div>
          <div className={styles.geometricShape2}></div>
          <div className={styles.geometricShape3}></div>
          
          <div className={styles.heroBadge}>
            <div className={styles.badgeDot}></div>
            <span>Interactive Learning Platform</span>
          </div>
          
          <h1 className={styles.heroTitle}>
            <span className={styles.titleLine1}>{siteConfig.title.split(' ').slice(0, 2).join(' ')}</span>
            <span className={styles.titleLine2}>{siteConfig.title.split(' ').slice(2).join(' ')}</span>
          </h1>
          
          <p className={styles.heroSubtitle}>
            {siteConfig.tagline}
          </p>
          
          {isLoaded && isSignedIn && user && (
            <div className={styles.welcomeMessage}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="2"/>
                <path d="M7 10L9 12L13 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <span>Welcome back, <strong>{user.firstName || user.username || user.emailAddresses[0]?.emailAddress}</strong></span>
            </div>
          )}
          
          <div className={styles.buttonsContainer}>
            <Link className={styles.buttonPrimary} to="/docs/chapter1">
              <span>Explore Content</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </Link>
            <Link className={styles.buttonSecondary} to="/chatbot">
              <span>AI Assistant</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect x="2" y="2" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="2"/>
                <circle cx="8" cy="8" r="2" fill="currentColor"/>
              </svg>
            </Link>
          </div>
        </div>
        
        <div className={styles.heroVisual}>
          <div className={styles.animatedGrid}></div>
          <div className={styles.floatingCube}></div>
          <div className={styles.rotatingCircle}></div>
          <div className={styles.geometricPattern}></div>
        </div>
      </div>
    </header>
  );
}

function Home() {
  const { user, isLoaded, isSignedIn } = useAuth();

  return (
    <Layout
      title={`Home`}
      description="Engineering Humanoid Robotics Textbook - Your guide to designing, building, and programming humanoid robots.">
      <HomepageHeader />
      <main className={styles.mainContent}>
        {/* Features Section */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Core Learning Areas</h2>
              <p className={styles.sectionDescription}>
                Master the essential domains that power modern humanoid robotics systems
              </p>
            </div>

            <div className={styles.featuresGrid}>
              <div className={`${styles.featureCard} ${styles.featureCard1}`}>
                <div className={styles.featureDecoration}></div>
                <div className={styles.featureHeader}>
                  <div className={styles.featureIcon}>
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                      <rect x="6" y="10" width="28" height="5" rx="2.5" fill="currentColor"/>
                      <rect x="6" y="18" width="22" height="5" rx="2.5" fill="currentColor"/>
                      <rect x="6" y="26" width="28" height="5" rx="2.5" fill="currentColor"/>
                      <circle cx="32" cy="20" r="6" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </div>
                  <div className={styles.featureNumber}>01</div>
                </div>
                <h3 className={styles.featureCardTitle}>Mechanical Design</h3>
                <p className={styles.featureCardDescription}>
                  Learn about the structural components, joint mechanisms, and kinematic systems that form the physical basis of humanoid robots.
                </p>
                <div className={styles.featureStats}>
                  <span className={styles.statItem}>
                    <strong>12</strong> Topics
                  </span>
                  <span className={styles.statItem}>
                    <strong>8h</strong> Content
                  </span>
                </div>
                <div className={styles.featureLink}>
                  <span>Explore Module</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
              </div>

              <div className={`${styles.featureCard} ${styles.featureCard2}`}>
                <div className={styles.featureDecoration}></div>
                <div className={styles.featureHeader}>
                  <div className={styles.featureIcon}>
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                      <circle cx="20" cy="20" r="12" stroke="currentColor" strokeWidth="2"/>
                      <path d="M20 12V20L26 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                      <circle cx="20" cy="20" r="4" fill="currentColor" opacity="0.3"/>
                    </svg>
                  </div>
                  <div className={styles.featureNumber}>02</div>
                </div>
                <h3 className={styles.featureCardTitle}>AI Integration</h3>
                <p className={styles.featureCardDescription}>
                  Explore artificial intelligence techniques for perception, decision-making, and behavior in humanoid robotics.
                </p>
                <div className={styles.featureStats}>
                  <span className={styles.statItem}>
                    <strong>15</strong> Topics
                  </span>
                  <span className={styles.statItem}>
                    <strong>10h</strong> Content
                  </span>
                </div>
                <div className={styles.featureLink}>
                  <span>Explore Module</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
              </div>

              <div className={`${styles.featureCard} ${styles.featureCard3}`}>
                <div className={styles.featureDecoration}></div>
                <div className={styles.featureHeader}>
                  <div className={styles.featureIcon}>
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                      <path d="M20 6L34 14V26L20 34L6 26V14L20 6Z" stroke="currentColor" strokeWidth="2" fill="none"/>
                      <path d="M20 14V34M6 14L20 20L34 14" stroke="currentColor" strokeWidth="2"/>
                      <circle cx="20" cy="20" r="6" stroke="currentColor" strokeWidth="2" fill="none"/>
                    </svg>
                  </div>
                  <div className={styles.featureNumber}>03</div>
                </div>
                <h3 className={styles.featureCardTitle}>Control Systems</h3>
                <p className={styles.featureCardDescription}>
                  Master the control algorithms that enable smooth and precise movement in complex robotic systems.
                </p>
                <div className={styles.featureStats}>
                  <span className={styles.statItem}>
                    <strong>18</strong> Topics
                  </span>
                  <span className={styles.statItem}>
                    <strong>12h</strong> Content
                  </span>
                </div>
                <div className={styles.featureLink}>
                  <span>Explore Module</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Chapters Section */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Curriculum Modules</h2>
              <p className={styles.sectionDescription}>
                Structured learning path through comprehensive chapters
              </p>
            </div>

            <div className={styles.chaptersGrid}>
              <Link to="/docs/chapter1" className={`${styles.chapterCard} ${styles.chapterCard1}`}>
                <div className={styles.chapterHeader}>
                  <div className={styles.chapterIcon}>
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                      <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2"/>
                      <path d="M16 8V16L22 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div className={styles.chapterBadge}>Foundation</div>
                </div>
                <div className={styles.chapterNumber}>01</div>
                <div className={styles.chapterContent}>
                  <h3 className={styles.chapterTitle}>Introduction to Humanoid Robotics</h3>
                  <p className={styles.chapterDescription}>Foundation concepts and overview of humanoid robotics systems</p>
                </div>
                <div className={styles.chapterFooter}>
                  <div className={styles.chapterMeta}>
                    <span className={styles.chapterDifficulty}>Beginner</span>
                    <span className={styles.chapterDuration}>2h read</span>
                  </div>
                  <div className={styles.chapterArrow}>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M7 4L13 10L7 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                </div>
              </Link>

              <Link to="/docs/chapter2" className={`${styles.chapterCard} ${styles.chapterCard2}`}>
                <div className={styles.chapterHeader}>
                  <div className={styles.chapterIcon}>
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                      <rect x="4" y="8" width="24" height="16" rx="2" stroke="currentColor" strokeWidth="2"/>
                      <path d="M12 14H20M12 18H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div className={styles.chapterBadge}>Core</div>
                </div>
                <div className={styles.chapterNumber}>02</div>
                <div className={styles.chapterContent}>
                  <h3 className={styles.chapterTitle}>Mechanical Design Principles</h3>
                  <p className={styles.chapterDescription}>Structural systems, mechanisms, and kinematic architectures</p>
                </div>
                <div className={styles.chapterFooter}>
                  <div className={styles.chapterMeta}>
                    <span className={styles.chapterDifficulty}>Intermediate</span>
                    <span className={styles.chapterDuration}>4h read</span>
                  </div>
                  <div className={styles.chapterArrow}>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M7 4L13 10L7 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                </div>
              </Link>

              <Link to="/docs/chapter3" className={`${styles.chapterCard} ${styles.chapterCard3}`}>
                <div className={styles.chapterHeader}>
                  <div className={styles.chapterIcon}>
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                      <path d="M16 4L28 10V22L16 28L4 22V10L16 4Z" stroke="currentColor" strokeWidth="2" fill="none"/>
                      <circle cx="16" cy="16" r="4" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </div>
                  <div className={styles.chapterBadge}>Advanced</div>
                </div>
                <div className={styles.chapterNumber}>03</div>
                <div className={styles.chapterContent}>
                  <h3 className={styles.chapterTitle}>Control Systems</h3>
                  <p className={styles.chapterDescription}>Algorithms, motion control, and stability techniques</p>
                </div>
                <div className={styles.chapterFooter}>
                  <div className={styles.chapterMeta}>
                    <span className={styles.chapterDifficulty}>Advanced</span>
                    <span className={styles.chapterDuration}>5h read</span>
                  </div>
                  <div className={styles.chapterArrow}>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M7 4L13 10L7 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                </div>
              </Link>

              <Link to="/docs/chapter4" className={`${styles.chapterCard} ${styles.chapterCard4}`}>
                <div className={styles.chapterHeader}>
                  <div className={styles.chapterIcon}>
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                      <path d="M16 2L20 12L30 12L22 18L26 28L16 22L6 28L10 18L2 12L12 12L16 2Z" stroke="currentColor" strokeWidth="2" fill="none"/>
                    </svg>
                  </div>
                  <div className={styles.chapterBadge}>AI/ML</div>
                </div>
                <div className={styles.chapterNumber}>04</div>
                <div className={styles.chapterContent}>
                  <h3 className={styles.chapterTitle}>AI Integration</h3>
                  <p className={styles.chapterDescription}>Perception, decision-making, and intelligent behaviors</p>
                </div>
                <div className={styles.chapterFooter}>
                  <div className={styles.chapterMeta}>
                    <span className={styles.chapterDifficulty}>Advanced</span>
                    <span className={styles.chapterDuration}>6h read</span>
                  </div>
                  <div className={styles.chapterArrow}>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M7 4L13 10L7 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                </div>
              </Link>

              <Link to="/docs/chapter5" className={`${styles.chapterCard} ${styles.chapterCard5}`}>
                <div className={styles.chapterHeader}>
                  <div className={styles.chapterIcon}>
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                      <path d="M16 6L20 14L28 14L22 19L24 27L16 23L8 27L10 19L4 14L12 14L16 6Z" stroke="currentColor" strokeWidth="2" fill="none"/>
                    </svg>
                  </div>
                  <div className={styles.chapterBadge}>Future</div>
                </div>
                <div className={styles.chapterNumber}>05</div>
                <div className={styles.chapterContent}>
                  <h3 className={styles.chapterTitle}>Ethics and Future</h3>
                  <p className={styles.chapterDescription}>Social impact, ethical considerations, and future trends</p>
                </div>
                <div className={styles.chapterFooter}>
                  <div className={styles.chapterMeta}>
                    <span className={styles.chapterDifficulty}>All Levels</span>
                    <span className={styles.chapterDuration}>3h read</span>
                  </div>
                  <div className={styles.chapterArrow}>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M7 4L13 10L7 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {isLoaded && isSignedIn && user && (
          <section className={styles.learningSection}>
            <div className={styles.learningPattern}></div>
            <h2 className={styles.learningTitle}>Continue Your Learning Journey</h2>
            <p className={styles.learningDescription}>
              Hello {user.firstName || user.username || 'learner'}! Pick up where you left off.
            </p>
            <div className={styles.learningButtons}>
              <Link className={styles.buttonPrimary} to="/docs/chapter1">
                Resume Learning
              </Link>
              <Link className={styles.buttonOutline} to="/chatbot">
                Ask Questions
              </Link>
              <Link className={styles.buttonOutline} to="/profile">
                View Progress
              </Link>
            </div>
          </section>
        )}

        <div className={styles.sectionDivider}></div>

        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.aboutSection}>
              <div className={styles.aboutHeader}>
                <h2 className={styles.aboutTitle}>Why Humanoid Robotics?</h2>
                <p className={styles.aboutSubtitle}>
                  Discover the future of robotics and AI integration
                </p>
              </div>
              <div className={styles.aboutGrid}>
                <div className={styles.aboutContent}>
                  <div className={styles.aboutFeature}>
                    <div className={styles.aboutFeatureIcon}>
                      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                        <path d="M16 4L28 10V22L16 28L4 22V10L16 4Z" stroke="currentColor" strokeWidth="2"/>
                        <circle cx="16" cy="16" r="6" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                    </div>
                    <h3>Cutting-Edge Technology</h3>
                    <p>
                      Humanoid robotics represents the convergence of mechanical engineering, artificial intelligence, and human-computer interaction. Master the technologies shaping tomorrow.
                    </p>
                  </div>
                  <div className={styles.aboutFeature}>
                    <div className={styles.aboutFeatureIcon}>
                      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                        <path d="M16 2L20 12L30 12L22 18L26 28L16 22L6 28L10 18L2 12L12 12L16 2Z" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                    </div>
                    <h3>Comprehensive Learning</h3>
                    <p>
                      Our comprehensive textbook guides you through fundamentals to advanced topics with practical examples, hands-on projects, and cutting-edge research insights.
                    </p>
                  </div>
                  <div className={styles.aboutFeature}>
                    <div className={styles.aboutFeatureIcon}>
                      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                        <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="2"/>
                        <path d="M16 10V16L20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                    </div>
                    <h3>Real-World Applications</h3>
                    <p>
                      Gain both theoretical knowledge and practical skills needed to excel in this rapidly evolving field. From research labs to industrial applications.
                    </p>
                  </div>
                  <div className={styles.aboutStats}>
                    <StatCounter target={100} suffix="+" delay={0} label="Learning Modules" />
                    <StatCounter target={50} suffix="+" delay={200} label="Hours of Content" />
                    <StatCounter24_7 delay={400} />
                  </div>
                </div>
                <div className={styles.aboutVisual}>
                  <div className={styles.visualContainer}>
                    <div className={styles.geometricShape1}></div>
                    <div className={styles.geometricShape2}></div>
                    <div className={styles.geometricShape3}></div>
                    <div className={styles.centerElement}>
                      <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
                        <circle cx="60" cy="60" r="50" stroke="currentColor" strokeWidth="3"/>
                        <path d="M60 30V60L80 70" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                        <circle cx="60" cy="60" r="15" fill="currentColor" opacity="0.2"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}

export default Home;
