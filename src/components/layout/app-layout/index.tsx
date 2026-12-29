import { useCallback, useEffect, useRef, useState } from 'react';
import { Outlet } from 'react-router';
import { cn } from '../../../_lib/utils';
import Footer from './footer';
import Header from './header';
import Sidebar from './sidebar';

const MOBILE_QUERY = '(max-width: 1023px)';

function isMobileViewport() {
    return window.matchMedia(MOBILE_QUERY).matches;
}

export default function AppLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(() => typeof window !== 'undefined' && !window.matchMedia(MOBILE_QUERY).matches);
    const toggleButtonRef = useRef<HTMLButtonElement>(null);

    const closeSidebar = useCallback(() => {
        setIsSidebarOpen(false);
        toggleButtonRef.current?.focus({ preventScroll: true });
    }, []);

    const handleNavigate = useCallback(() => {
        if (isMobileViewport()) {
            closeSidebar();
        }
    }, [closeSidebar]);

    useEffect(() => {
        if (!isSidebarOpen || !isMobileViewport()) {
            return;
        }

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                closeSidebar();
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isSidebarOpen, closeSidebar]);

    return (
        <>
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-slate-950 focus:shadow-lg focus:ring-2 focus:ring-primary/30"
            >
                Skip to content
            </a>

            <div className="min-h-dvh bg-secondary text-slate-950">
                <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} onNavigate={handleNavigate} />

                <div
                    className={cn(
                        'flex min-h-dvh flex-col transition-[padding] duration-300 ease-out motion-reduce:transition-none',
                        isSidebarOpen && 'lg:pl-72',
                    )}
                >
                    <Header
                        isSidebarOpen={isSidebarOpen}
                        onToggleSidebar={() => setIsSidebarOpen((open) => !open)}
                        menuButtonRef={toggleButtonRef}
                    />

                    <main id="main-content" tabIndex={-1} className="flex-1 px-4 py-6 focus:outline-none sm:px-6 lg:px-8">
                        <Outlet />
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
