import React, { useRef } from 'react';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import { FeatureList } from '../../data/homepage';
import styles from './Timeline.module.css';

export default function CurriculumTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progressHeight, setProgressHeight] = React.useState(0);
  const [activeIdx, setActiveIdx] = React.useState(-1);

  React.useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const { top, height } = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const triggerPoint = windowHeight * 0.6; // Trigger animation when 60% down screen

      // Calculate how far the container is past the trigger point
      // When top is at triggerPoint, progress is 0.
      // When bottom is at triggerPoint, progress is height.
      const scrollY = triggerPoint - top;

      let progress = (scrollY / height) * 100;
      progress = Math.max(0, Math.min(progress, 100));

      setProgressHeight(progress);

      // Determine active index based on progress
      // Assuming even spacing, map progress to index
      const totalItems = FeatureList.length;
      const step = 100 / totalItems;
      const current = Math.floor(progress / step);
      setActiveIdx(current);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className={styles.timelineSection}>
      <div className="container">
        <div className={styles.header}>
          <h2>The Journey</h2>
          <p>A step-by-step path from basics to advanced embodied intelligence.</p>
        </div>

        <div className={styles.timeline} ref={containerRef}>
          {/* Continuous Vertical Lines */}
          <div className={styles.lineTrack}></div>
          <div
            className={styles.lineProgress}
            style={{ height: `${progressHeight}%` }}
          ></div>

          {FeatureList.map((item, idx) => (
            <div key={idx} className={clsx(styles.timelineItem, idx <= activeIdx && styles.active)}>
              <div className={styles.marker}>
                <div className={styles.dot}></div>
              </div>
              <div className={styles.content}>
                <div className={styles.iconWrapper}>
                  <item.Icon className={styles.icon} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Link to={item.link} className={styles.link}>
                  Explore Module &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
