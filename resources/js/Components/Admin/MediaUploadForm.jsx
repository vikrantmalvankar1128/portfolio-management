import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { useForm } from '@inertiajs/react';

function getVideoDuration(file) {
    return new Promise((resolve) => {
        if (!file.type.startsWith('video/')) {
            resolve(null);
            return;
        }

        const video = document.createElement('video');
        video.preload = 'metadata';

        video.onloadedmetadata = () => {
            window.URL.revokeObjectURL(video.src);
            resolve(Number.isFinite(video.duration) ? video.duration : null);
        };

        video.onerror = () => {
            window.URL.revokeObjectURL(video.src);
            resolve(null);
        };

        video.src = URL.createObjectURL(file);
    });
}

export default function MediaUploadForm({ categories = [] }) {
    const { data, setData, post, processing, errors, progress } = useForm({
        title: '',
        description: '',
        category_id: '',
        files: [],
        durations: [],
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('admin.media.store'), {
            forceFormData: true,
        });
    };

    const handleFilesChange = async (e) => {
        const files = Array.from(e.target.files || []);
        const durations = await Promise.all(files.map(getVideoDuration));

        setData((current) => ({
            ...current,
            files,
            durations,
        }));
    };

    const selectedFiles = Array.from(data.files || []);

    return (
        <form onSubmit={submit} className="space-y-4">
            <div>
                <InputLabel htmlFor="title" value="Title (optional)" />
                <TextInput
                    id="title"
                    className="mt-1 block w-full"
                    value={data.title}
                    onChange={(e) => setData('title', e.target.value)}
                    placeholder="Leave blank to use each file name"
                />
                <p className="mt-1 text-xs text-gray-500">
                    With multiple files, titles become Title 1, Title 2, etc.
                </p>
                <InputError className="mt-2" message={errors.title} />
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

            <div>
                <InputLabel htmlFor="category_id" value="Category" />
                <select
                    id="category_id"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    value={data.category_id}
                    onChange={(e) => setData('category_id', e.target.value)}
                >
                    <option value="">Uncategorized</option>
                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>
                <InputError className="mt-2" message={errors.category_id} />
            </div>

            <div>
                <InputLabel htmlFor="files" value="Images or Videos" />
                <input
                    id="files"
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/jpg,video/mp4,video/quicktime,video/webm"
                    className="mt-1 block w-full text-sm text-gray-600"
                    onChange={handleFilesChange}
                    required
                />
                <p className="mt-1 text-xs text-gray-500">
                    You can select up to 20 files. Max 1024 MB per file. Videos
                    under 25 seconds appear in Reels.
                </p>
                <InputError className="mt-2" message={errors.files} />
                <InputError className="mt-2" message={errors['files.0']} />

                {selectedFiles.length > 0 && (
                    <ul className="mt-3 space-y-1 rounded-md border border-gray-200 bg-gray-50 p-3 text-sm text-gray-700">
                        {selectedFiles.map((file, index) => {
                            const duration = data.durations?.[index];

                            return (
                                <li key={`${file.name}-${index}`}>
                                    {file.name}{' '}
                                    <span className="text-gray-500">
                                        ({(file.size / (1024 * 1024)).toFixed(2)}{' '}
                                        MB
                                        {duration
                                            ? ` · ${duration.toFixed(1)}s`
                                            : ''}
                                        )
                                    </span>
                                    {duration !== null &&
                                        duration !== undefined &&
                                        duration > 0 &&
                                        duration < 25 && (
                                            <span className="ml-2 rounded bg-stone-900 px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-white">
                                                Reel
                                            </span>
                                        )}
                                </li>
                            );
                        })}
                    </ul>
                )}

                {progress && (
                    <div className="mt-2 h-2 w-full overflow-hidden rounded bg-gray-200">
                        <div
                            className="h-2 bg-gray-800 transition-all"
                            style={{ width: `${progress.percentage}%` }}
                        />
                    </div>
                )}
            </div>

            <PrimaryButton disabled={processing}>
                {processing
                    ? 'Uploading...'
                    : `Upload ${selectedFiles.length || ''} Media`}
            </PrimaryButton>
        </form>
    );
}
