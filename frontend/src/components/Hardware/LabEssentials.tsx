import React from 'react';
import { HardwareList } from '../../data/homepage';
import clsx from 'clsx';
import styles from './Lab.module.css';

export default function LabEssentials() {
  const ref = React.useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className={clsx(styles.labSection, isVisible && styles.visible)}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.info}>
            <h2>Lab Essentials</h2>
            <p>Hardware recommendations for every budget.</p>
          </div>

          <div className={styles.list}>
            {HardwareList.map((item, idx) => (
              <div
                key={idx}
                className={styles.item}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className={styles.itemHeader}>
                  <h3>{item.title}</h3>
                  <span className={styles.cost}>{item.cost}</span>
                </div>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
