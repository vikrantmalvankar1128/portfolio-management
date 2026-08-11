import PortfolioLayout from '@/Layouts/PortfolioLayout';
import { Head, Link } from '@inertiajs/react';

export default function Show({ item }) {
    return (
        <PortfolioLayout>
            <Head title={item.title} />

            <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
                <Link
                    href={route('portfolio.index')}
                    className="text-sm text-stone-600 underline hover:text-stone-900"
                >
                    Back to work
                </Link>

                <div className="mt-6 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200">
                    <div className="bg-stone-100">
                        {item.file_type === 'video' ? (
                            <video
                                src={item.url}
                                controls
                                className="max-h-[70vh] w-full object-contain"
                            />
                        ) : (
                            <img
                                src={item.url}
                                alt={item.title}
                                className="max-h-[70vh] w-full object-contain"
                            />
                        )}
                    </div>

                    <div className="space-y-2 p-6">
                        <p className="text-sm uppercase tracking-wide text-stone-500">
                            {item.category?.name ?? 'Uncategorized'}
                            {' · '}
                            {item.file_type}
                        </p>
                        <h1 className="text-3xl font-semibold text-stone-900">
                            {item.title}
                        </h1>
                        <p className="text-stone-600">
                            {item.description || 'No description'}
                        </p>
                    </div>
                </div>
            </div>
        </PortfolioLayout>
    );
}
