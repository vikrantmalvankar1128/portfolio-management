import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function Index({ brands }) {
    const destroy = (id) => {
        if (confirm('Delete this brand?')) {
            router.delete(route('admin.brands.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Brands
                </h2>
            }
        >
            <Head title="Brands" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl space-y-6 sm:px-6 lg:px-8">
                    <div className="flex justify-end">
                        <Link
                            href={route('admin.brands.create')}
                            className="inline-flex items-center rounded-md bg-gray-800 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-gray-700"
                        >
                            Add Brand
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
                                            Parent
                                        </th>
                                        <th className="px-4 py-3 text-left font-medium text-gray-600">
                                            Type
                                        </th>
                                        <th className="px-4 py-3 text-left font-medium text-gray-600">
                                            Sequence
                                        </th>
                                        <th className="px-4 py-3 text-right font-medium text-gray-600">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {brands.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan="6"
                                                className="px-4 py-6 text-center text-gray-500"
                                            >
                                                No brands found.
                                            </td>
                                        </tr>
                                    ) : (
                                        brands.map((brand) => (
                                            <tr key={brand.id}>
                                                <td className="px-4 py-3 text-gray-900">
                                                    {brand.id}
                                                </td>
                                                <td className="px-4 py-3 text-gray-900">
                                                    {brand.name}
                                                </td>
                                                <td className="px-4 py-3 text-gray-900">
                                                    {brand.parent?.name ?? '-'}
                                                </td>
                                                <td className="px-4 py-3 text-gray-900">
                                                    {brand.type ?? '-'}
                                                </td>
                                                <td className="px-4 py-3 text-gray-900">
                                                    {brand.sequence}
                                                </td>
                                                <td className="px-4 py-3 text-right">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            destroy(brand.id)
                                                        }
                                                        className="text-sm text-red-600 hover:text-red-800"
                                                    >
                                                        Delete
                                                    </button>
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
