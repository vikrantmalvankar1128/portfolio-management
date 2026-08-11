import MediaCard from '@/Components/Media/MediaCard';

export default function MediaGrid({ media = [] }) {
    if (media.length === 0) {
        return (
            <div className="rounded-xl bg-white px-6 py-16 text-center text-stone-500 shadow-sm ring-1 ring-stone-200">
                No work to show yet.
            </div>
        );
    }

    return (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {media.map((item) => (
                <MediaCard key={item.id} item={item} />
            ))}
        </div>
    );
}
