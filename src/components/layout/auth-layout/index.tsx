import { Outlet } from 'react-router';

export default function AuthLayout() {
    return (
        <main className="flex justify-center items-center min-h-dvh overflow-hidden bg-secondary">
            <div className="w-md rounded-xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-xl sm:p-9">
                <Outlet />
            </div>
        </main>
    );
}
