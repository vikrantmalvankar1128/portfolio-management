import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { useForm } from '@inertiajs/react';

export default function BrandForm({ parents = [] }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        parent_id: '',
        type: '',
        sequence: 0,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('admin.brands.store'), {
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
                <InputLabel htmlFor="parent_id" value="Parent Brand" />
                <select
                    id="parent_id"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    value={data.parent_id}
                    onChange={(e) => setData('parent_id', e.target.value)}
                >
                    <option value="">None</option>
                    {parents.map((parent) => (
                        <option key={parent.id} value={parent.id}>
                            {parent.name}
                        </option>
                    ))}
                </select>
                <InputError className="mt-2" message={errors.parent_id} />
            </div>

            <div>
                <InputLabel htmlFor="type" value="Type" />
                <TextInput
                    id="type"
                    className="mt-1 block w-full"
                    value={data.type}
                    onChange={(e) => setData('type', e.target.value)}
                    placeholder="e.g. client, partner"
                />
                <InputError className="mt-2" message={errors.type} />
            </div>

            <div>
                <InputLabel htmlFor="sequence" value="Sequence" />
                <TextInput
                    id="sequence"
                    type="number"
                    min="0"
                    className="mt-1 block w-full"
                    value={data.sequence}
                    onChange={(e) => setData('sequence', e.target.value)}
                />
                <InputError className="mt-2" message={errors.sequence} />
            </div>

            <PrimaryButton disabled={processing}>Add Brand</PrimaryButton>
        </form>
    );
}
