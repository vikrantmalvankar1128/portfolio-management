import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

function formatFileSize(bytes) {
    if (!bytes) return '-';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function Index({ media }) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Media
                </h2>
            }
        >
            <Head title="Media" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl space-y-6 sm:px-6 lg:px-8">
                    {media.length === 0 ? (
                        <div className="rounded-lg bg-white px-6 py-16 text-center shadow-sm">
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-gray-500">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    className="h-8 w-8"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z"
                                    />
                                </svg>
                            </div>

                            <h3 className="text-lg font-medium text-gray-900">
                                No media found
                            </h3>
                            <p className="mt-2 text-sm text-gray-600">
                                Upload your first image or video to start building
                                your portfolio.
                            </p>

                            <div className="mt-6">
                                <Link
                                    href={route('admin.media.create')}
                                    className="inline-flex items-center rounded-md bg-gray-800 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-gray-700"
                                >
                                    Upload Media
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="flex justify-end">
                                <Link
                                    href={route('admin.media.create')}
                                    className="inline-flex items-center rounded-md bg-gray-800 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-gray-700"
                                >
                                    Upload Media
                                </Link>
                            </div>

                            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {media.map((item) => (
                                    <div
                                        key={item.id}
                                        className="overflow-hidden rounded-lg bg-white shadow-sm"
                                    >
                                        <div className="aspect-video bg-gray-100">
                                            {item.file_type === 'video' ? (
                                                <video
                                                    src={item.url}
                                                    controls
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <img
                                                    src={item.url}
                                                    alt={item.title}
                                                    className="h-full w-full object-cover"
                                                />
                                            )}
                                        </div>

                                        <div className="space-y-1 p-4">
                                            <div className="flex items-start justify-between gap-2">
                                                <h3 className="font-medium text-gray-900">
                                                    {item.title}
                                                </h3>
                                                <span className="shrink-0 rounded bg-gray-100 px-2 py-0.5 text-xs uppercase text-gray-600">
                                                    {item.file_type}
                                                </span>
                                            </div>

                                            <p className="text-sm text-gray-600">
                                                {item.description ||
                                                    'No description'}
                                            </p>

                                            <p className="text-xs text-gray-500">
                                                {item.category?.name ??
                                                    'Uncategorized'}
                                                {' · '}
                                                {formatFileSize(item.file_size)}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
