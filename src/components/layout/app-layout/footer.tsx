export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="border-t border-slate-200/80 bg-white/60 px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-1.5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
                <p>© {year} Storefront Admin</p>
                <p>Built for modern commerce.</p>
            </div>
        </footer>
    );
}
