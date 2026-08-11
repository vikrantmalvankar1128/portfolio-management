import BrandForm from '@/Components/Admin/BrandForm';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Create({ parents }) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Add Brand
                </h2>
            }
        >
            <Head title="Add Brand" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="mb-4">
                        <Link
                            href={route('admin.brands.index')}
                            className="text-sm text-gray-600 underline hover:text-gray-900"
                        >
                            Back to brands
                        </Link>
                    </div>

                    <div className="overflow-hidden bg-white p-6 shadow-sm sm:rounded-lg">
                        <BrandForm parents={parents} />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
