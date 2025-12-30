import React, { JSX } from 'react';
import Link from '@docusaurus/Link';
import { useSession, signOut } from '../../lib/auth-client-factory';

export default function AuthNavbar(props: any): JSX.Element {
    const { data: session, isPending } = useSession();
    const isMobile = props.mobile;

    const handleLogout = async () => {
        console.log("Logout initiated...");
        try {
            // 1. Clear Local Chat State
            localStorage.removeItem('chatkit_thread_id');
            localStorage.removeItem('chatkit_thread_anonymous');

            // 2. Attempt SignOut with Timeout Fallback
            // If the server doesn't respond in 2 seconds, we force the redirect anyway.
            await Promise.race([
                signOut({
                    fetchOptions: {
                        onSuccess: () => {
                            console.log("SignOut Success");
                            window.location.href = '/';
                        },
                        onError: (ctx) => {
                             console.error("SignOut Failed:", ctx.error);
                             window.location.href = '/';
                        }
                    }
                }),
                new Promise((resolve) => setTimeout(() => {
                    console.warn("SignOut timed out - forcing redirect");
                    resolve(true);
                }, 2000))
            ]);

            // 3. Ensure redirect happens if the race was won by timeout or simple completion
            window.location.href = '/';

        } catch (error) {
            console.error('Logout Critical Error:', error);
            window.location.href = '/';
        }
    };

    // LOADING STATE
    if (isPending) {
         if (isMobile) {
             return <li className="menu__list-item"><div className="menu__link">Loading...</div></li>;
         }
         return <div className="navbar__item">Loading...</div>;
    }

    if (props.mobile) {
        if (session) {
            return (
                <li className="menu__list-item">
                    <div className="menu__link" style={{display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'flex-start', padding: '0.5rem 1rem'}}>
                        <div style={{display: 'flex', alignItems: 'center', gap: '8px', width: '100%'}}>
                            <span style={{fontSize: '1.2em'}}>⌬</span>
                            <Link to="/auth" className="menu__link" style={{padding: 0, flex: 1}}>
                                {session.user.name}
                            </Link>
                        </div>
                        <button
                            className="clean-btn button button--secondary button--block"
                            onClick={handleLogout}
                            style={{marginTop: '0.5rem'}}
                        >
                            Sign Out
                        </button>
                    </div>
                </li>
            );
        }

        return (
            <li className="menu__list-item">
                <Link
                    to="/auth"
                    className="menu__link"
                    {...props}
                    style={{display: 'flex', alignItems: 'center', gap: '8px'}}
                >
                    <span>❖</span>
                    <span>Begin Identity</span>
                </Link>
            </li>
        );
    }

    // DESKTOP RENDER
    if (session) {
        return (
            <div className="navbar__item" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {/* User Profile Link */}
                <Link
                    to="/auth"
                    className="button button--prism"
                    style={{ display: 'flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}
                >
                    <span style={{ fontSize: '1.1em' }}>⌬</span>
                    <span>{session.user.name.split(' ')[0]}</span>
                </Link>

                {/* Logout Button */}
                <button
                    className="clean-btn"
                    onClick={handleLogout}
                    title="Sign Out"
                    style={{
                        fontSize: '1.2rem',
                        opacity: 0.7,
                        cursor: 'pointer',
                        padding: '6px 8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.2s ease',
                        color: 'var(--hira-text-dark)',
                        borderRadius: '50%',
                        marginLeft: '4px'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.opacity = '1';
                        e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.05)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.opacity = '0.7';
                        e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                >
                     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                        <polyline points="16 17 21 12 16 7"></polyline>
                        <line x1="21" y1="12" x2="9" y2="12"></line>
                    </svg>
                </button>
            </div>
        );
    }

    return (
        <div className="navbar__item">
            <Link
                to="/auth"
                className="button button--prism"
                {...props}
                style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
            >
                <span>❖</span> {/* Diamond/Prism icon */}
                <span>Begin Identity</span>
            </Link>
        </div>
    );
}
