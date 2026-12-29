import type { ComponentProps, ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../_lib/utils';

export type SelectOption = {
    label: string;
    value: string | number;
    disabled?: boolean;
};

export interface SelectProps extends Omit<ComponentProps<'select'>, 'children'> {
    /** Option list used to build the native options. */
    options?: readonly SelectOption[];
    /** Disabled first option shown when the field has no value. */
    placeholder?: string;
    /** Applies the error styling and sets aria-invalid. */
    invalid?: boolean;
    /** Class name for the positioning wrapper. */
    wrapperClassName?: string;
    children?: ReactNode;
}

export function Select({
    className,
    wrapperClassName,
    options,
    placeholder,
    invalid = false,
    'aria-invalid': ariaInvalid,
    children,
    defaultValue,
    value,
    ...props
}: SelectProps) {
    return (
        <div data-slot="select-wrapper" className={cn('relative', wrapperClassName)}>
            <select
                data-slot="select"
                aria-invalid={invalid ? true : ariaInvalid}
                value={value}
                defaultValue={
                    value === undefined ? (defaultValue ?? (placeholder ? '' : undefined)) : undefined
                }
                className={cn(
                    'peer h-11 w-full cursor-pointer appearance-none rounded-lg border border-slate-200 bg-white py-2 pl-3.5 pr-10 text-sm text-slate-900 shadow-xs outline-none transition duration-200 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/15 disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-destructive aria-[invalid=true]:focus:border-destructive aria-[invalid=true]:focus:ring-destructive/15',
                    className,
                )}
                {...props}
            >
                {placeholder ? (
                    <option value="" disabled>
                        {placeholder}
                    </option>
                ) : null}
                {options?.map((option) => (
                    <option key={option.value} value={option.value} disabled={option.disabled}>
                        {option.label}
                    </option>
                ))}
                {children}
            </select>
            <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 transition-colors peer-focus:text-primary peer-aria-[invalid=true]:text-destructive"
            />
        </div>
    );
}
