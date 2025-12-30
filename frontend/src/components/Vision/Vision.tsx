import React from 'react';
import clsx from 'clsx';
import { WhyPhysicalAI } from '../../data/homepage';
import styles from './Vision.module.css';

export default function Vision() {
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
    <section ref={ref} className={clsx(styles.visionSection, isVisible && styles.visible)}>
      <div className="container">
        <div className="row">
          <div className="col col--4">
            <h2 className={styles.heading}>
              Why <br/>
              Physical AI?
            </h2>
            <p className={styles.lead}>
              Bridging the gap between the digital mind and the material world.
            </p>
          </div>
          <div className="col col--8">
            <div className={styles.grid}>
              {WhyPhysicalAI.map((item, idx) => (
                <div key={idx} className={styles.visionItem} style={{ transitionDelay: `${idx * 150}ms` }}>
                  <div className={styles.line}></div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
