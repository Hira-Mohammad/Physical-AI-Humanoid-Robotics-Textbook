import React, { useEffect, useRef } from 'react';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

// New v2 Components
import HeroModern from '../components/Hero/HeroModern';
import Vision from '../components/Vision/Vision';
import CurriculumTimeline from '../components/Curriculum/Timeline';
import LabEssentials from '../components/Hardware/LabEssentials';

function ScrollReveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="fade-in-section">
      {children}
    </div>
  );
}

export default function Home(): JSX.Element {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Home`}
      description="The open source curriculum for Physical AI and Humanoid Robotics.">

      <HeroModern />

      <main>
        <Vision />

        <ScrollReveal>
          <CurriculumTimeline />
        </ScrollReveal>

        <LabEssentials />
      </main>


    </Layout>
  );
}
