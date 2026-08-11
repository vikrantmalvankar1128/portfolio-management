import { Link } from '@inertiajs/react';

export default function MediaCard({ item }) {
    return (
        <Link
            href={route('portfolio.show', item.id)}
            className="group block overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-stone-200 transition hover:-translate-y-0.5 hover:shadow-md"
        >
            <div className="aspect-[4/3] overflow-hidden bg-stone-100">
                {item.file_type === 'video' ? (
                    <div className="relative h-full w-full">
                        <video
                            src={item.url}
                            muted
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                        <span className="absolute bottom-3 left-3 rounded bg-black/70 px-2 py-1 text-xs uppercase tracking-wide text-white">
                            Video
                        </span>
                    </div>
                ) : (
                    <img
                        src={item.url}
                        alt={item.title}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                )}
            </div>

            <div className="space-y-1 p-4">
                <h3 className="font-medium text-stone-900">{item.title}</h3>
                <p className="text-sm text-stone-500">
                    {item.category?.name ?? 'Uncategorized'}
                </p>
            </div>
        </Link>
    );
}
