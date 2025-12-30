import React, { useState, useEffect } from 'react';
import { ChatKit, useChatKit } from '@openai/chatkit-react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useSession } from '../lib/auth-client-factory';
import styles from '../css/chat.module.css';
import { TbMessageChatbot } from 'react-icons/tb';

// Inner component that handles a specific chat session
// By keying this component, we ensure useChatKit is completely reset when the user changes
const ChatKitSession: React.FC<{
    storageKey: string;
    config: { url: string; domainKey: string };
    token?: string;
}> = ({ storageKey, config, token }) => {
    // Always initialize with a thread ID from storage if available, otherwise null (New Thread)
    const [initialThread] = useState<string | null>(() => {
        const saved = localStorage.getItem(storageKey);
        if (saved) {

            return saved;
        }

        return null;
    });

    const [isChatOpen, setIsChatOpen] = useState(false);

    // Define custom fetch to inject Authorization header
    // ChatKit generic types for fetch are compatible with window.fetch
    const customFetch: typeof fetch = React.useCallback(async (input, init) => {
        const headers = new Headers(init?.headers);
        if (token) {
            headers.set("Authorization", `Bearer ${token}`);
        }
        return fetch(input, { ...init, headers });
    }, [token]);

    const { control, setThreadId } = useChatKit({
        api: {
            ...config,
            fetch: customFetch
        },
        initialThread,
        theme: {
            colorScheme: 'light',
            radius: 'pill',
            density: 'spacious',
            color: {
                grayscale: { hue: 317, tint: 9, shade: 3 },
                accent: { primary: '#FCA5A5', level: 2 }
            },
            typography: {
                baseSize: 17,
                fontFamily: 'Lora, serif',
                fontSources: [
                    {
                        family: 'Lora',
                        src: 'https://fonts.gstatic.com/s/lora/v37/0QIvMX1D_JOuMwr7I_FMl_E.woff2',
                        weight: 600,
                        style: 'normal',
                        display: 'swap'
                    }
                ]
            }
        },
        startScreen: {
            greeting: 'Welcome. I am ready to explore physical AI with you.',
            prompts: [
                { icon: 'book-open', label: 'Curriculum', prompt: 'What modules are available?' },
                { icon: 'write', label: 'Philosophy', prompt: 'Why is physical AI important?' },
                { icon: 'desktop', label: 'Hardware', prompt: 'What equipment do I need?' }
            ],
        },
        composer: {
            placeholder: 'Ask a question...',
            attachments: { enabled: false },
            tools: [],
        },
        onThreadChange: ({ threadId }) => {
            localStorage.setItem(storageKey, threadId);
        },
    });

    // Restore latest thread for authenticated users if starting new
    useEffect(() => {
        const restoreLatestThread = async () => {
            // Only attempt restore if:
            // 1. User is authenticated (token exists)
            // 2. We are currently in "New Thread" mode (initialThread was null)
            // 3. We haven't already loaded a thread (check current thread via control?)
            if (!token || initialThread) return;

            try {

                const response = await customFetch(config.url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        type: 'threads.list',
                        params: { limit: 1, order: 'desc' }
                    })
                });

                if (!response.ok) return;

                const data = await response.json();
                if (data.data && data.data.length > 0) {
                    const latestThreadId = data.data[0].id;

                    setThreadId(latestThreadId);
                    // Update storage so next reload uses it immediately
                    localStorage.setItem(storageKey, latestThreadId);
                } else {

                }
            } catch (e) {
                console.error('[ChatKitSession] Failed to restore thread:', e);
            }
        };

        restoreLatestThread();
    }, [token, initialThread, config.url, customFetch, control, storageKey, setThreadId]);


// ... (imports remain the same, ensure React is imported)

// ... (ChatKitSession component code before return)

    return (
        <>
            {!isChatOpen && (
                <button
                    onClick={() => setIsChatOpen(true)}
                    className={styles.launcherBtn}
                    aria-label="Open Chat"
                >
                    <TbMessageChatbot className={styles.chatIcon} />
                </button>
            )}

            {isChatOpen && (
                <>
                    <div
                        onClick={() => setIsChatOpen(false)}
                        className={styles.backdrop}
                    />
                    <div className={styles.widgetContainer}>
                        <div className={styles.widgetContent}>
                            <ChatKit control={control} className="chatkit-full" />
                        </div>
                    </div>
                </>
            )}
        </>
    );
};

const ChatBot: React.FC = () => {
    const { siteConfig } = useDocusaurusContext();
    const { chatKitUrl, chatKitDomainKey } = siteConfig.customFields as { chatKitUrl: string; chatKitDomainKey: string };

    // Use session but don't block render. Default to anonymous.
    const { data: session, isPending } = useSession();

    // Don't render anything until we know who the user is.
    // This prevents identifying as "Anonymous" during the split second where session is loading,
    // which would cause User's thread ID to be written to the anonymous key.
    if (isPending) return null;

    // Distinct storage key calculation
    // IMPORTANT: The key prop on ChatKitSession forces a full remount when this value changes.
    const storageKey = session?.user?.id
        ? `chatkit_thread_${session.user.id}`
        : 'chatkit_thread_anonymous';

    // Extract token from session (better-auth structure: data.session.token)
    const token = session?.session?.token;

    return (
        <ChatKitSession
            key={storageKey}
            storageKey={storageKey}
            config={{ url: chatKitUrl, domainKey: chatKitDomainKey }}
            token={token}
        />
    );
};

export default ChatBot;
