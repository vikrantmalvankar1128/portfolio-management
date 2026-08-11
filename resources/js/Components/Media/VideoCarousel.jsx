import { Link } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';

export default function VideoCarousel({ videos = [] }) {
    const scrollerRef = useRef(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    const updateScrollState = () => {
        const el = scrollerRef.current;
        if (!el) return;

        setCanScrollLeft(el.scrollLeft > 8);
        setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
    };

    useEffect(() => {
        updateScrollState();
        window.addEventListener('resize', updateScrollState);
        return () => window.removeEventListener('resize', updateScrollState);
    }, [videos]);

    if (videos.length === 0) {
        return null;
    }

    const scrollByCard = (direction) => {
        const el = scrollerRef.current;
        if (!el) return;

        const amount = Math.min(el.clientWidth * 0.85, 420);
        el.scrollBy({ left: direction * amount, behavior: 'smooth' });
    };

    return (
        <section className="mb-16">
            <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-semibold tracking-tight text-stone-900">
                        Videos
                    </h2>
                    <p className="mt-1 text-sm text-stone-600">
                        Browse featured video work
                    </p>
                </div>

                <div className="flex gap-2">
                    <button
                        type="button"
                        onClick={() => scrollByCard(-1)}
                        disabled={!canScrollLeft}
                        aria-label="Previous videos"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-700 transition hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            className="h-5 w-5"
                        >
                            <path
                                fillRule="evenodd"
                                d="M11.78 5.22a.75.75 0 0 1 0 1.06L8.06 10l3.72 3.72a.75.75 0 1 1-1.06 1.06l-4.25-4.25a.75.75 0 0 1 0-1.06l4.25-4.25a.75.75 0 0 1 1.06 0Z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </button>
                    <button
                        type="button"
                        onClick={() => scrollByCard(1)}
                        disabled={!canScrollRight}
                        aria-label="Next videos"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-700 transition hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            className="h-5 w-5"
                        >
                            <path
                                fillRule="evenodd"
                                d="M8.22 5.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 10 8.22 6.28a.75.75 0 0 1 0-1.06Z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </button>
                </div>
            </div>

            <div
                ref={scrollerRef}
                onScroll={updateScrollState}
                className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-2 scrollbar-thin sm:mx-0 sm:px-0"
            >
                {videos.map((item) => (
                    <Link
                        key={item.id}
                        href={route('portfolio.show', item.id)}
                        className="group w-[85%] max-w-md shrink-0 snap-start overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200 transition hover:-translate-y-0.5 hover:shadow-md sm:w-96"
                    >
                        <div className="relative aspect-video bg-stone-100">
                            <video
                                src={item.url}
                                muted
                                playsInline
                                preload="metadata"
                                className="h-full w-full object-cover"
                                onMouseEnter={(e) => e.currentTarget.play()}
                                onMouseLeave={(e) => {
                                    e.currentTarget.pause();
                                    e.currentTarget.currentTime = 0;
                                }}
                            />
                            <span className="absolute left-3 top-3 rounded bg-black/70 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
                                Video
                            </span>
                        </div>

                        <div className="space-y-1 p-4">
                            <h3 className="truncate font-medium text-stone-900">
                                {item.title}
                            </h3>
                            <p className="text-sm text-stone-500">
                                {item.category?.name ?? 'Uncategorized'}
                                {item.duration
                                    ? ` · ${Number(item.duration).toFixed(1)}s`
                                    : ''}
                            </p>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
