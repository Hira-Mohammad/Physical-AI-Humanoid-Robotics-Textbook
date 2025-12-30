import React, { JSX, useEffect, useState } from 'react';
import Layout from '@theme/Layout';
import { SignUpForm } from '../components/Auth/SignUpForm';
import { SignInForm } from '../components/Auth/SignInForm';
import { Questions } from '../components/Auth/Questions';
import { authClient, useSession } from '../lib/auth-client-factory';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from '../css/Auth.module.css';

export default function AuthPage(): JSX.Element {
    const { siteConfig } = useDocusaurusContext();
    const [step, setStep] = useState<'signin' | 'signup' | 'profile'>('signin');
    const { data: session, isPending } = useSession();
    const [offset, setOffset] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            const x = (e.clientX / window.innerWidth) * 2 - 1;
            const y = (e.clientY / window.innerHeight) * 2 - 1;
            setOffset({ x, y });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    // Effect to check if user is logged in but missing profile, or just logged in
    React.useEffect(() => {
        if (!isPending && session) {
            setStep('profile');
        }
    }, [session, isPending]);

    const handleProfileSubmit = async (profileData: any) => {
        try {
            const chatKitUrl = siteConfig?.customFields?.chatKitUrl as string || 'http://localhost:8000/chatkit';
            const apiBase = chatKitUrl.replace('/chatkit', '');
            const token = session?.session?.token;

            const headers: Record<string, string> = {
                'Content-Type': 'application/json',
            };
            if (token) {
                headers['Authorization'] = `Bearer ${token}`;
            }

            const response = await fetch(`${apiBase}/api/user/profile`, {
                method: 'POST',
                headers,
                body: JSON.stringify(profileData),
                credentials: 'include'
            });

            if (response.ok) {
                window.location.href = '/';
            } else {
                console.error("Failed to save profile");
                alert("Failed to save profile. Please try again.");
            }
        } catch (e) {
            console.error(e);
            alert("Error saving profile.");
        }
    };


    return (
        <Layout
            title={`Authentication`}
            description="Sign in to your Robotics Journey"
            noFooter>

            <div className={styles.prismScope}> {/* Scope Variables */}
                <div className={styles.pageContainer}>
                    {/* Parallax Background */}
                    <div className={styles.blobLayer} style={{ transform: `translate(${offset.x * -20}px, ${offset.y * -20}px)` }}>
                        <div className={styles.orb1}></div>
                    </div>
                    <div className={styles.blobLayer} style={{ transform: `translate(${offset.x * 20}px, ${offset.y * 30}px)` }}>
                        <div className={styles.orb2}></div>
                    </div>

                    {/* The Prism */}
                    <div className={`${styles.prismContainer} ${step === 'profile' ? styles.prismWide : ''}`}>

                        {/* Header Content */}
                        <div className={styles.header}>
                            <h1 className={styles.title}>
                                {step === 'signin' ? 'Welcome Back' : step === 'signup' ? 'Begin Genesis' : 'Neural Identity'}
                            </h1>
                            <p className={styles.subtitle}>
                                {step === 'signin' ? 'Access your physical AI workspace.'
                                : step === 'signup' ? 'Initialize your robotics journey.'
                                : 'Calibrate your digital twin parameters.'}
                            </p>
                        </div>

                        {/* Content Faces */}
                        {step === 'signin' && (
                            <>
                                <SignInForm onSuccess={async () => {
                            // Attempt to merge anonymous chat
                                     try {
                                // Check primarily for the anonymous thread key
                                        const threadId = localStorage.getItem('chatkit_thread_anonymous') || localStorage.getItem('chatkit_thread_id');
                                        if (threadId) {
                                            const sessionData = await authClient.getSession();
                                            const token = sessionData?.data?.session?.token;
                                    const userId = sessionData?.data?.user?.id;

                                    console.log(`[AuthPage] Preparing merge. Found Thread: ${threadId}. Current User: ${userId}`);

                                    // Use siteConfig if available, or fallback safely
                                            const chatKitUrl = siteConfig?.customFields?.chatKitUrl as string || 'http://localhost:8000/chatkit';
                                    // Derive API base from ChatKit URL or default
                                            const apiBase = chatKitUrl.replace('/chatkit', '');

                                                await fetch(`${apiBase}/api/chatkit/merge`, {
                                                method: 'POST',
                                                headers: {
                                                    'Content-Type': 'application/json',
                                                    'Authorization': token ? `Bearer ${token}` : ''
                                                },
                                                body: JSON.stringify({ thread_id: threadId }),
                                                credentials: 'include'
                                            });
                                            localStorage.removeItem('chatkit_thread_anonymous');
                                            localStorage.removeItem('chatkit_thread_id');
                                        }
                                    } catch (err) {
                                        console.warn("Failed to merge chat session:", err);
                                    }
                                    window.location.href = '/';
                                }} />

                                <div className={styles.toggleRow}>
                                    <button onClick={() => setStep('signup')} className={styles.toggleLink}>
                                        Create Account
                                    </button>
                                </div>
                            </>
                        )}

                        {step === 'signup' && (
                            <>
                                <SignUpForm onSuccess={() => setStep('profile')} />
                                <div className={styles.toggleRow}>
                                    <button onClick={() => setStep('signin')} className={styles.toggleLink}>
                                        Already have an account?
                                    </button>
                                </div>
                            </>
                        )}

                        {step === 'profile' && (
                            <Questions onSubmit={handleProfileSubmit} />
                        )}

                    </div>
                </div>
            </div>
        </Layout>
    );
}
