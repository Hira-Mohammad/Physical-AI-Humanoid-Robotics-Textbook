import React from 'react';
import { IconType } from 'react-icons';
import { FaRobot, FaLayerGroup, FaBrain, FaEye, FaCheckCircle, FaUniversity, FaMicrochip, FaCloud, FaLeaf, FaFeather, FaLightbulb } from 'react-icons/fa';

export interface FeatureItem {
  title: string;
  Icon: IconType;
  description: JSX.Element;
  link: string;
}

export interface LearningOutcome {
  title: string;
  description: string;
  Icon: IconType;
  delay?: number;
}

export interface HardwareItem {
  title: string;
  description: string;
  image?: string; // Optional now
  cost: string;
}

export const FeatureList: FeatureItem[] = [
  {
    title: 'Foundations of ROS 2',
    Icon: FaLeaf,
    description: (
      <>
        Understand the organic nervous system of robots. Learn nodes, topics, and services in a calm, structured environment.
      </>
    ),
    link: '/docs/modules/module-1-ros2/intro',
  },
  {
    title: 'Digital Environments',
    Icon: FaLayerGroup,
    description: (
      <>
        Safe spaces to fail and learn. Use Gazebo and Unity to visualize physics before entering the real world.
      </>
    ),
    link: '/docs/modules/module-2-gazebo-unity/intro',
  },
  {
    title: 'The AI Mind',
    Icon: FaBrain,
    description: (
      <>
        Connect perception to action. Leverage NVIDIA Isaac for high-performance learning and reasoning.
      </>
    ),
    link: '/docs/modules/module-3-isaac/intro',
  },
  {
    title: 'Vision & Language',
    Icon: FaEye,
    description: (
      <>
        Teach robots to see and understand. Deploy multimodal foundation models like RT-2.
      </>
    ),
    link: '/docs/modules/module-4-vla/intro',
  },
];

export const LearningOutcomesList: LearningOutcome[] = [
  {
    title: 'Holistic Understanding',
    description: 'Weave together hardware control, software logic, and AI reasoning into a cohesive whole.',
    Icon: FaUniversity,
  },
  {
    title: 'Safe Simulation',
    description: 'Master the art of creating photorealistic twins to train your agents without risk.',
    Icon: FaFeather,
  },
  {
    title: 'Intelligent Agents',
    description: 'Deploy advanced VLA models that can reason about the world around them.',
    Icon: FaLightbulb,
  },
  {
    title: 'Lifecycle Mastery',
    description: 'Learn the complete journey of a robot from initial boot to confident deployment.',
    Icon: FaCheckCircle,
  },
];

export const HardwareList: HardwareItem[] = [
  {
    title: 'Cloud Lab',
    description: 'A zero-setup, accessible browser environment. Start your journey immediately from anywhere.',
    cost: 'Accessible',
  },
  {
    title: 'Essential Kit',
    description: 'A balanced physical kit featuring the Jetson Orin Nano for hands-on learning.',
    cost: 'Budget Friendly',
  },
  {
    title: 'Advanced Research',
    description: 'Complete university-grade setup with quadruped platforms and manipulators.',
    cost: 'Professional',
  },
];

export const WhyPhysicalAI: { title: string; description: string }[] = [
  {
    title: 'Bridging Worlds',
    description: 'Physical AI connects the abstract reasoning of language models with the tangible beauty of motion.',
  },
  {
    title: 'Embodied Wisdom',
    description: 'Moving beyond text to meaningful interaction. Giving AI a presence in our shared reality.',
  },
  {
    title: 'A New Era',
    description: 'Robotics isn\'t just industrial anymore; it\'s personal, helpful, and part of our daily lives.',
  },
];
