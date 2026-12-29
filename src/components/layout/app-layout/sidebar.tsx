import { Store } from 'lucide-react';
import { Link, NavLink } from 'react-router';
import { NAVLINK, SIDEBAR_MENU } from '../../../_lib/nav';
import { cn } from '../../../_lib/utils';
import AccordionCompact from '../../block/accordion-compact';

type SidebarProps = {
    isOpen: boolean;
    onClose: () => void;
    onNavigate?: () => void;
};

export default function Sidebar({ isOpen, onClose, onNavigate }: SidebarProps) {
    return (
        <>
            <div
                aria-hidden="true"
                onClick={onClose}
                className={cn(
                    'fixed inset-x-0 bottom-0 top-16 z-30 bg-slate-950/40 backdrop-blur-sm transition-opacity duration-300 motion-reduce:transition-none lg:hidden',
                    isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
                )}
            />

            <aside
                id="app-sidebar"
                aria-label="Sidebar navigation"
                aria-hidden={!isOpen}
                inert={!isOpen}
                className={cn(
                    'fixed bottom-0 left-0 top-16 z-40 flex w-72 max-w-[85vw] flex-col border-r border-slate-200 bg-white shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none lg:top-0 lg:max-w-none lg:shadow-none',
                    isOpen ? 'translate-x-0' : '-translate-x-full',
                )}
            >
                <SidebarContent onNavigate={onNavigate} />
            </aside>
        </>
    );
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
    return (
        <div className="flex min-h-0 flex-1 flex-col">
            <div className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-slate-200/80 px-5">
                <Link
                    to="/dashboard"
                    onClick={onNavigate}
                    className="flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-sm shadow-primary/20">
                        <Store className="h-5 w-5" />
                    </span>
                    <span className="truncate text-base font-semibold tracking-tight text-slate-950">
                        Storefront<span className="text-primary">.</span>
                    </span>
                </Link>
            </div>

            <nav aria-label="Primary" className="flex-1 overflow-y-auto px-3 py-5">
                <div className="space-y-2">
                    <NavLink
                        to={NAVLINK.DASHBOARD}
                        className={({ isActive }) =>
                            cn(
                                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                                isActive ? 'bg-primary/10 text-primary' : 'text-slate-600 hover:bg-secondary hover:text-slate-950',
                            )
                        }
                    >
                        Dashboard
                    </NavLink>
                    {SIDEBAR_MENU.map(({ icon, label, children }) => (
                        <div key={label}>
                            <AccordionCompact title={label} icon={icon}>
                                {children?.map(({ label: childLabel, url }) => (
                                    <NavLink
                                        key={childLabel}
                                        to={url}
                                        onClick={onNavigate}
                                        className={({ isActive }) =>
                                            cn(
                                                'flex items-center gap-3 rounded-lg px-3 py-2 ml-3.5 text-sm font-medium transition-colors',
                                                isActive
                                                    ? 'bg-primary/10 text-primary'
                                                    : 'text-slate-600 hover:bg-secondary hover:text-slate-950',
                                            )
                                        }
                                    >
                                        - {label}
                                    </NavLink>
                                ))}
                            </AccordionCompact>
                        </div>
                    ))}
                </div>
            </nav>
        </div>
    );
}
