import React, { useState, useEffect } from 'react';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import styles from './HeroModern.module.css';

export default function HeroModern() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Calculate normalized mouse position (-1 to 1)
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setOffset({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <header className={styles.heroWrapper}>
      <div className="container">
        <div className={styles.heroGrid}>
          {/* Left: Text Content */}
          <div className={clsx(styles.heroContent, 'fade-in-section', 'is-visible')}>
            <div className={styles.badge}>
              New Curriculum 2025
            </div>
            <h1 className={styles.title}>
              Embodied <br/>
              <span className={styles.highlight}>Intelligence.</span>
            </h1>
            <p className={styles.subtitle}>
              The complete open-source guide to building <br/>
              <strong>Humanoid Robots</strong> and deploying <strong>VLA Models</strong>.
            </p>
            <div className={styles.buttonGroup}>
              <Link
                className="button button--primary button--lg"
                to="/docs/modules/module-1-ros2/intro">
                Start the Journey
              </Link>
              <Link
                className={clsx("button button--secondary button--lg", styles.githubButton)}
                to="https://github.com/Hira-Mohammad/Physical-AI-Humanoid-Robotics-Textbook">
                GitHub
              </Link>
            </div>
          </div>

          {/* Right: Visual Abstract */}
          <div className={styles.heroVisual}>
            <div
              className={styles.glassCard}
              style={{
                transform: `perspective(1000px) rotateY(${offset.x * -5}deg) rotateX(${offset.y * 5}deg) translateZ(10px)`
              }}
            >
              <div className={styles.cardHeader}>
                <div className={styles.dot}></div>
                <div className={styles.dot}></div>
                <div className={styles.dot}></div>
              </div>
              <div className={styles.codeBlock}>
                <span className={styles.comment}># Define your robot</span>
                <br/>
                <span className={styles.keyword}>class</span> <span className={styles.class}>Humanoid</span>(Agent):
                <br/>
                &nbsp;&nbsp;<span className={styles.keyword}>def</span> <span className={styles.method}>perceive</span>(self):
                <br/>
                &nbsp;&nbsp;&nbsp;&nbsp;<span className={styles.return}>return</span> VLA.vision()
                <br/>
                &nbsp;&nbsp;<span className={styles.keyword}>def</span> <span className={styles.method}>act</span>(self):
                <br/>
                &nbsp;&nbsp;&nbsp;&nbsp;self.servos.move()
              </div>
            </div>
            {/* Ambient Background Globs - Parallax Wrapper + Float Inner */}
            <div
              className={styles.blobWrapper}
              style={{ transform: `translate(${offset.x * -30}px, ${offset.y * -20}px)` }}
            >
              <div className={styles.blob1}></div>
            </div>

            <div
              className={styles.blobWrapper}
              style={{ transform: `translate(${offset.x * 20}px, ${offset.y * 30}px)` }}
            >
               <div className={styles.blob2}></div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
