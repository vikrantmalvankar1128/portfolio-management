import { Link } from '@inertiajs/react';

export default function ReelsSection({ reels = [] }) {
    if (reels.length === 0) {
        return null;
    }

    return (
        <section className="mb-16">
            <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-semibold tracking-tight text-stone-900">
                        Reels
                    </h2>
                    <p className="mt-1 text-sm text-stone-600">
                        Short videos under 25 seconds
                    </p>
                </div>
            </div>

            <div className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
                {reels.map((item) => (
                    <Link
                        key={item.id}
                        href={route('portfolio.show', item.id)}
                        className="group relative w-44 shrink-0 overflow-hidden rounded-2xl bg-stone-900 shadow-sm ring-1 ring-stone-200 sm:w-52"
                    >
                        <div className="aspect-[9/16] bg-stone-800">
                            <video
                                src={item.url}
                                muted
                                playsInline
                                preload="metadata"
                                className="h-full w-full object-cover opacity-90 transition duration-300 group-hover:scale-105 group-hover:opacity-100"
                                onMouseEnter={(e) => e.currentTarget.play()}
                                onMouseLeave={(e) => {
                                    e.currentTarget.pause();
                                    e.currentTarget.currentTime = 0;
                                }}
                            />
                        </div>

                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 pt-10">
                            <p className="truncate text-sm font-medium text-white">
                                {item.title}
                            </p>
                            <p className="mt-0.5 text-xs text-white/70">
                                {item.duration
                                    ? `${Number(item.duration).toFixed(1)}s`
                                    : 'Reel'}
                            </p>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
