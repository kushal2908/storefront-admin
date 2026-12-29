import { ArrowRight, CircleExclamationPoint, Eye, EyeOff, LoaderCircle, LockKeyhole, Mail, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { cn } from '../../../_lib/utils';
import { Input } from '../../../components/ui';

type LoginFormValues = {
    email: string;
    password: string;
    remember: boolean;
};

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormValues>({
        mode: 'onTouched',
        defaultValues: {
            email: '',
            password: '',
            remember: true,
        },
    });

    const onSubmit = async ({ email, password }: LoginFormValues) => {
        // Preview request to exercise the loading state.
        // Replace this with your real authentication call.
        console.log(email, password);
        await new Promise((resolve) => setTimeout(resolve, 900));
    };

    return (
        <>
            <div className="animate-fade-up">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-secondary px-2.5 py-1 text-xs font-medium text-primary">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Admin workspace
                </span>
                <h1 className="mt-5 text-[1.9rem] font-semibold leading-tight tracking-[-0.035em] text-slate-950">Welcome back</h1>
                <p className="mt-2 text-sm leading-6 text-slate-500">Sign in to keep your storefront moving.</p>
            </div>

            <form className="mt-7 space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="animate-fade-up" style={{ animationDelay: '90ms' }}>
                    <div className="group relative">
                        <Mail
                            aria-hidden="true"
                            className={cn(
                                'pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 transition-colors',
                                errors.email ? 'text-destructive' : 'text-slate-400 group-focus-within:text-primary',
                            )}
                        />
                        <Input
                            id="email"
                            label="Email address"
                            type="email"
                            autoComplete="email"
                            invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'email-error' : undefined}
                            className="pl-11"
                            {...register('email', {
                                required: 'Enter your email address.',
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: 'Enter a valid email address.',
                                },
                            })}
                        />
                    </div>
                    {errors.email ? (
                        <p id="email-error" role="alert" className="mt-2 flex items-start gap-1.5 text-sm text-destructive animate-fade-up">
                            <CircleExclamationPoint className="mt-0.5 h-4 w-4 shrink-0" />
                            {errors.email.message}
                        </p>
                    ) : null}
                </div>

                <div className="animate-fade-up" style={{ animationDelay: '150ms' }}>
                    <div className="group relative">
                        <LockKeyhole
                            aria-hidden="true"
                            className={cn(
                                'pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 transition-colors',
                                errors.password ? 'text-destructive' : 'text-slate-400 group-focus-within:text-primary',
                            )}
                        />
                        <Input
                            id="password"
                            label="Password"
                            type={showPassword ? 'text' : 'password'}
                            autoComplete="current-password"
                            invalid={Boolean(errors.password)}
                            aria-describedby={errors.password ? 'password-error' : undefined}
                            className="pl-11 pr-12"
                            {...register('password', {
                                required: 'Enter your password.',
                            })}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword((visible) => !visible)}
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                            aria-pressed={showPassword}
                            className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                        >
                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                    </div>
                    {errors.password ? (
                        <p id="password-error" role="alert" className="mt-2 flex items-start gap-1.5 text-sm text-destructive animate-fade-up">
                            <CircleExclamationPoint className="mt-0.5 h-4 w-4 shrink-0" />
                            {errors.password.message}
                        </p>
                    ) : null}
                </div>

                <div className="flex items-center animate-fade-up" style={{ animationDelay: '210ms' }}>
                    <label htmlFor="remember" className="flex cursor-pointer select-none items-center gap-2.5 text-sm text-slate-600">
                        <input
                            id="remember"
                            type="checkbox"
                            className="h-4 w-4 rounded border-slate-300 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-1"
                            {...register('remember')}
                        />
                        Keep me signed in
                    </label>
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-primary px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-all duration-300 hover:bg-primary/90 hover:shadow-primary/30 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/25 disabled:cursor-not-allowed disabled:opacity-75"
                >
                    <span
                        aria-hidden="true"
                        className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[450%] motion-reduce:hidden"
                    />
                    {isSubmitting ? (
                        <>
                            <LoaderCircle className="h-4 w-4 animate-spin motion-reduce:animate-none" />
                            Signing in…
                        </>
                    ) : (
                        <>
                            Sign in
                            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </>
                    )}
                </button>
            </form>
        </>
    );
}
