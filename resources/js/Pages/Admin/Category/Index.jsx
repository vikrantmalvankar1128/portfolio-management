import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Index({ categories }) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Category
                </h2>
            }
        >
            <Head title="Category" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl space-y-6 sm:px-6 lg:px-8">
                    <div className="flex justify-end">
                        <Link
                            href={route('admin.categories.create')}
                            className="inline-flex items-center rounded-md bg-gray-800 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-gray-700"
                        >
                            Add Category
                        </Link>
                    </div>

                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="overflow-x-auto p-6">
                            <table className="min-w-full divide-y divide-gray-200 text-sm">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-4 py-3 text-left font-medium text-gray-600">
                                            ID
                                        </th>
                                        <th className="px-4 py-3 text-left font-medium text-gray-600">
                                            Name
                                        </th>
                                        <th className="px-4 py-3 text-left font-medium text-gray-600">
                                            Slug
                                        </th>
                                        <th className="px-4 py-3 text-left font-medium text-gray-600">
                                            Description
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {categories.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan="4"
                                                className="px-4 py-6 text-center text-gray-500"
                                            >
                                                No categories found.
                                            </td>
                                        </tr>
                                    ) : (
                                        categories.map((category) => (
                                            <tr key={category.id}>
                                                <td className="px-4 py-3 text-gray-900">
                                                    {category.id}
                                                </td>
                                                <td className="px-4 py-3 text-gray-900">
                                                    {category.name}
                                                </td>
                                                <td className="px-4 py-3 text-gray-900">
                                                    {category.slug}
                                                </td>
                                                <td className="px-4 py-3 text-gray-900">
                                                    {category.description ?? '-'}
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
