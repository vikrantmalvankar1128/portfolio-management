import MediaUploadForm from '@/Components/Admin/MediaUploadForm';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Create({ categories }) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Upload Media
                </h2>
            }
        >
            <Head title="Upload Media" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="mb-4">
                        <Link
                            href={route('admin.media.index')}
                            className="text-sm text-gray-600 underline hover:text-gray-900"
                        >
                            Back to media
                        </Link>
                    </div>

                    <div className="overflow-hidden bg-white p-6 shadow-sm sm:rounded-lg">
                        <MediaUploadForm categories={categories} />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
