import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { useForm } from '@inertiajs/react';

export default function CategoryForm() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        slug: '',
        description: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('admin.categories.store'), {
            onSuccess: () => reset(),
        });
    };

    return (
        <form onSubmit={submit} className="space-y-4">
            <div>
                <InputLabel htmlFor="name" value="Name" />
                <TextInput
                    id="name"
                    className="mt-1 block w-full"
                    value={data.name}
                    onChange={(e) => setData('name', e.target.value)}
                    required
                />
                <InputError className="mt-2" message={errors.name} />
            </div>

            <div>
                <InputLabel htmlFor="slug" value="Slug" />
                <TextInput
                    id="slug"
                    className="mt-1 block w-full"
                    value={data.slug}
                    onChange={(e) => setData('slug', e.target.value)}
                    required
                />
                <InputError className="mt-2" message={errors.slug} />
            </div>

            <div>
                <InputLabel htmlFor="description" value="Description" />
                <textarea
                    id="description"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    value={data.description}
                    onChange={(e) => setData('description', e.target.value)}
                    rows={3}
                />
                <InputError className="mt-2" message={errors.description} />
            </div>

            <PrimaryButton disabled={processing}>Add Category</PrimaryButton>
        </form>
    );
}
