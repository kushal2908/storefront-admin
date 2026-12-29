'use client';

import { useState } from 'react';
import { ChevronDown, type LucideIcon } from 'lucide-react';
import { cn } from '../../_lib/utils';

type Props = {
    title?: string;
    icon?: LucideIcon;
    defaultOpen?: boolean;
    children: React.ReactNode;
};

export default function AccordionCompact({ title, icon: Icon, defaultOpen = false, children }: Props) {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div className="w-full">
            <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setIsOpen((prev) => !prev)}
                className="flex w-full items-center justify-between gap-2 text-left  hover:bg-gray-100 hover:cursor-pointer rounded-lg px-2 py-2 text-sm font-medium transition-colors"
            >
                <span className="flex min-w-0 items-center gap-2">
                    {Icon && <Icon className="size-4 shrink-0" />}
                    <span className="truncate">{title}</span>
                </span>
                <ChevronDown className={cn('size-4 shrink-0 text-slate-500 transition-transform duration-200', isOpen && 'rotate-180')} />
            </button>

            {isOpen && <div className="px-2 pb-2 pt-1">{children}</div>}
        </div>
    );
}
