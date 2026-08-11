import { Link } from '@inertiajs/react';

export default function CategoryFilter({ categories = [], active = null }) {
    return (
        <div className="flex flex-wrap gap-2">
            <Link
                href={route('portfolio.index')}
                className={
                    'rounded-full px-4 py-2 text-sm transition ' +
                    (active
                        ? 'bg-stone-200 text-stone-700 hover:bg-stone-300'
                        : 'bg-stone-900 text-white')
                }
            >
                All
            </Link>

            {categories.map((category) => (
                <Link
                    key={category.id}
                    href={route('portfolio.index', { category: category.slug })}
                    className={
                        'rounded-full px-4 py-2 text-sm transition ' +
                        (active === category.slug
                            ? 'bg-stone-900 text-white'
                            : 'bg-stone-200 text-stone-700 hover:bg-stone-300')
                    }
                >
                    {category.name}
                </Link>
            ))}
        </div>
    );
}
