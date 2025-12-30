import React, { useState, useEffect } from 'react';
import styles from '../../css/Auth.module.css';
import { authClient } from '../../lib/auth-client-factory';

// Options based on Physical AI & Humanoid Robotics Textbook
const LANGUAGES = ['Python', 'C++', 'Rust', 'TypeScript'];
const EXPERIENCE_LEVELS = ['Reviewer', 'Student', 'Researcher'];
const TOOLS = ['ROS 2 Humble', 'Unity', 'Isaac Sim', 'PyTorch', 'Docker / Linux'];
const DEVICES = ['Jetson Orin Nano', 'Cloud Lab', 'Robotic Manipulator', 'Linux Workstation'];

interface ProfileData {
    software_context: {
        languages: string[];
        experience_level: string;
        preferred_tools: string[];
    };
    hardware_context: {
        devices: string[];
        specifications: Record<string, any>;
        constraints: string[];
    };
}

interface QuestionsProps {
    onSubmit: (data: ProfileData) => Promise<void>;
}

export const Questions: React.FC<QuestionsProps> = ({ onSubmit }) => {
    const [currentStep, setCurrentStep] = useState(1);
    const [languages, setLanguages] = useState<string[]>([]);
    const [experience, setExperience] = useState('Student');
    const [tools, setTools] = useState<string[]>([]);
    const [devices, setDevices] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);
    const [userName, setUserName] = useState('Robotics Cadet');

    useEffect(() => {
        // Fetch user name for the card
        async function fetchUser() {
            try {
                const { data } = await authClient.getSession();
                if (data?.user?.name) {
                    setUserName(data.user.name);
                }
            } catch (err) {
                console.log("No session user found for card");
            }
        }
        fetchUser();
    }, []);

    const handleMultiSelect = (
        current: string[],
        setter: (val: string[]) => void,
        item: string
    ) => {
        if (current.includes(item)) {
            setter(current.filter(i => i !== item));
        } else {
            setter([...current, item]);
        }
    };

    const handleNext = () => {
        setCurrentStep(prev => prev + 1);
    };

    const handleBack = () => {
        setCurrentStep(prev => prev - 1);
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            await onSubmit({
                software_context: {
                    languages,
                    experience_level: experience,
                    preferred_tools: tools
                },
                hardware_context: {
                    devices,
                    specifications: {},
                    constraints: []
                }
            });
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ width: '100%' }}>
            {/* Step Indicator */}
            <div className={styles.stepIndicator}>
                {[1, 2, 3].map(s => (
                    <div
                        key={s}
                        className={`${styles.stepDot} ${currentStep >= s ? styles.stepDotActive : ''}`}
                    />
                ))}
            </div>

            {/* Header */}
            <div className={styles.header} style={{ marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold' }}>
                    {currentStep === 1 ? 'Phase 1: Core Parameters' :
                     currentStep === 2 ? 'Phase 2: Hardware Link' :
                     'Phase 3: Protocol Sync'}
                </span>
            </div>

            <div className={styles.formGroup}>

                {/* Step 1: Experience */}
                {currentStep === 1 && (
                    <div className={styles.gridParams}>
                        {EXPERIENCE_LEVELS.map(level => (
                            <div
                                key={level}
                                className={`${styles.paramCard} ${experience === level ? styles.paramCardActive : ''}`}
                                onClick={() => setExperience(level)}
                            >
                                {level}
                            </div>
                        ))}
                    </div>
                )}

                {/* Step 2: Hardware */}
                {currentStep === 2 && (
                    <>
                        <label className={styles.label}>Active Hardware Modules</label>
                        <div className={styles.gridParams}>
                            {DEVICES.map(device => (
                                <div
                                    key={device}
                                    className={`${styles.paramCard} ${devices.includes(device) ? styles.paramCardActive : ''}`}
                                    onClick={() => handleMultiSelect(devices, setDevices, device)}
                                >
                                    {device}
                                </div>
                            ))}
                        </div>
                    </>
                )}

                {/* Step 3: Software & Tools */}
                {currentStep === 3 && (
                    <>
                        <label className={styles.label}>Supported Languages</label>
                        <div className={styles.gridParams}>
                            {LANGUAGES.map(lang => (
                                <div
                                    key={lang}
                                    className={`${styles.paramCard} ${languages.includes(lang) ? styles.paramCardActive : ''}`}
                                    onClick={() => handleMultiSelect(languages, setLanguages, lang)}
                                >
                                    {lang}
                                </div>
                            ))}
                        </div>

                        <label className={styles.label} style={{ marginTop: '1.5rem' }}>Preferred Toolchain</label>
                        <div className={styles.gridParams}>
                            {TOOLS.map(tool => (
                                <div
                                    key={tool}
                                    className={`${styles.paramCard} ${tools.includes(tool) ? styles.paramCardActive : ''}`}
                                    onClick={() => handleMultiSelect(tools, setTools, tool)}
                                >
                                    {tool}
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>

            {/* Navigation Buttons */}
            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                {currentStep > 1 && (
                    <button type="button" onClick={handleBack} className={styles.prismButton} style={{ background: 'transparent', border: '1px solid var(--prism-border)', color: 'var(--text-main)', boxShadow: 'none' }}>
                        Back
                    </button>
                )}

                {currentStep < 3 ? (
                    <button type="button" onClick={handleNext} className={styles.prismButton}>
                        Next Phase
                    </button>
                ) : (
                    <button type="button" onClick={handleSubmit} disabled={loading} className={styles.prismButton}>
                        {loading ? 'Finalizing System...' : 'Complete Calibration'}
                    </button>
                )}
            </div>
        </div>
    );
};
