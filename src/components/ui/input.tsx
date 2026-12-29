import type { ComponentProps } from 'react';
import { cn } from '../../_lib/utils';

export interface InputProps extends ComponentProps<'input'> {
    /** Applies the error styling and sets aria-invalid. */
    invalid?: boolean;
    /** Adds a floating label that sits inside the field until focus or a value is present. */
    label?: string;
    /** Class name for the wrapper created when a label is supplied. */
    containerClassName?: string;
    /** Class name for the floating label text, useful when the input has leading padding. */
    labelClassName?: string;
}

export function Input({
    className,
    invalid = false,
    label,
    containerClassName,
    labelClassName,
    'aria-invalid': ariaInvalid,
    id,
    placeholder,
    ...props
}: InputProps) {
    const input = (
        <input
            id={id}
            data-slot="input"
            aria-invalid={invalid ? true : ariaInvalid}
            placeholder={label ? ' ' : placeholder}
            className={cn(
                'flex h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-xs outline-none transition duration-200 selection:bg-primary/15 selection:text-primary placeholder:text-slate-400 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-slate-700 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/15 disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-destructive aria-[invalid=true]:focus:border-destructive aria-[invalid=true]:focus:ring-destructive/15',
                label && 'peer bg-white',
                className,
            )}
            {...props}
        />
    );

    if (!label) {
        return input;
    }

    return (
        <label htmlFor={id} data-slot="input-field" className={cn('relative block', containerClassName)}>
            {input}
            <span
                data-slot="input-label"
                className={cn(
                    'pointer-events-none absolute start-3.5 top-0 z-10 -translate-y-1/2 bg-white px-1.5 text-xs font-medium leading-4 text-slate-500 transition-all duration-200 motion-reduce:transition-none',
                    'peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm peer-placeholder-shown:leading-5',
                    'peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-xs peer-focus:leading-4 peer-focus:text-primary',
                    'peer-aria-[invalid=true]:text-destructive',
                    labelClassName,
                )}
            >
                {label}
            </span>
        </label>
    );
}
