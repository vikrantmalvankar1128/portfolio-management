import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link, usePage } from '@inertiajs/react';

export default function PortfolioLayout({ children }) {
    const user = usePage().props.auth.user;

    return (
        <div className="min-h-screen bg-stone-50 text-stone-900">
            <header className="border-b border-stone-200 bg-white/90 backdrop-blur">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                    <Link href={route('portfolio.index')} className="flex items-center gap-3">
                        <ApplicationLogo className="block h-9 w-auto fill-current text-stone-800" />
                        <span className="text-lg font-semibold tracking-tight">
                            Portfolio
                        </span>
                    </Link>

                    <nav className="flex items-center gap-4 text-sm">
                        <Link
                            href={route('portfolio.index')}
                            className="text-stone-600 transition hover:text-stone-900"
                        >
                            Work
                        </Link>
                        <a
                            href={`${route('portfolio.index')}#contact`}
                            className="text-stone-600 transition hover:text-stone-900"
                        >
                            Contact
                        </a>

                        {user ? (
                            <Link
                                href={route('admin.dashboard')}
                                className="rounded-md bg-stone-900 px-3 py-2 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-stone-700"
                            >
                                Admin
                            </Link>
                        ) : (
                            <Link
                                href={route('login')}
                                className="text-stone-600 transition hover:text-stone-900"
                            >
                                Login
                            </Link>
                        )}
                    </nav>
                </div>
            </header>

            <main>{children}</main>

            <footer className="mt-16 border-t border-stone-200 py-8 text-center text-sm text-stone-500">
                Portfolio showcase
            </footer>
        </div>
    );
}
