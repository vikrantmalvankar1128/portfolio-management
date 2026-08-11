import ContactSection from '@/Components/Media/ContactSection';
import ImageCarousel from '@/Components/Media/ImageCarousel';
import ReelsSection from '@/Components/Media/ReelsSection';
import VideoCarousel from '@/Components/Media/VideoCarousel';
import PortfolioLayout from '@/Layouts/PortfolioLayout';
import { Head } from '@inertiajs/react';

export default function Index({ images, videos, reels, contact }) {
    return (
        <PortfolioLayout>
            <Head title="Work" />

            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="mb-10 max-w-2xl">
                    <h1 className="text-4xl font-semibold tracking-tight text-stone-900">
                        Selected work
                    </h1>
                    <p className="mt-3 text-stone-600">
                        Browse images and videos from the portfolio.
                    </p>
                </div>

                <ImageCarousel images={images} />

                <VideoCarousel videos={videos} />

                <ReelsSection reels={reels} />
            </div>

            <ContactSection contact={contact} />
        </PortfolioLayout>
    );
}
