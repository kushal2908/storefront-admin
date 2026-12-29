import { LogOut, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import type { Ref } from 'react';
import { useNavigate } from 'react-router';

type HeaderProps = {
    isSidebarOpen: boolean;
    onToggleSidebar: () => void;
    menuButtonRef?: Ref<HTMLButtonElement>;
};

export default function Header({ isSidebarOpen, onToggleSidebar, menuButtonRef }: HeaderProps) {
    const navigate = useNavigate();

    return (
        <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
            <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
                <button
                    ref={menuButtonRef}
                    type="button"
                    onClick={onToggleSidebar}
                    aria-label={isSidebarOpen ? 'Close sidebar' : 'Open sidebar'}
                    title={isSidebarOpen ? 'Close sidebar' : 'Open sidebar'}
                    aria-controls="app-sidebar"
                    aria-expanded={isSidebarOpen}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-secondary hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                >
                    {isSidebarOpen ? (
                        <PanelLeftClose aria-hidden="true" className="h-4 w-4" />
                    ) : (
                        <PanelLeftOpen aria-hidden="true" className="h-4 w-4" />
                    )}
                </button>

                <div className="min-w-0"></div>

                <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
                    <div className="hidden text-right sm:block">
                        <p className="text-sm font-medium leading-4 text-slate-900">Store admin</p>
                        <p className="mt-0.5 text-xs leading-4 text-slate-400">Administrator</p>
                    </div>
                    <div
                        aria-hidden="true"
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary ring-1 ring-primary/15"
                    >
                        SA
                    </div>
                    <span aria-hidden="true" className="hidden h-8 w-px bg-slate-200 sm:block" />
                    <button
                        type="button"
                        onClick={() => navigate('/')}
                        aria-label="Sign out"
                        title="Sign out"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 shadow-xs transition hover:border-destructive/30 hover:bg-destructive/5 hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                    >
                        <LogOut className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </header>
    );
}
