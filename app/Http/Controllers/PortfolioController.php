<?php

namespace App\Http\Controllers;

use App\Models\Media;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class PortfolioController extends Controller
{
    public function index()
    {
        $reels = Media::query()
            ->reels()
            ->with('category')
            ->latest()
            ->get()
            ->map(fn (Media $item) => $this->transformMedia($item));

        $videos = Media::query()
            ->where('file_type', 'video')
            ->where(function ($query) {
                $query->whereNull('duration')
                    ->orWhere('duration', '>=', 25);
            })
            ->with('category')
            ->latest()
            ->get()
            ->map(fn (Media $item) => $this->transformMedia($item));

        $images = Media::query()
            ->where('file_type', 'image')
            ->with('category')
            ->latest()
            ->get()
            ->map(fn (Media $item) => $this->transformMedia($item));

        return Inertia::render('Portfolio/Index', [
            'images' => $images,
            'videos' => $videos,
            'reels' => $reels,
            'contact' => [
                'intro' => "Have a project in mind? Reach out and let's talk.",
                'email' => 'hello@portfolio.example',
                'phone' => '+91 98765 43210',
                'location' => 'Mumbai, India',
                'instagram' => 'https://instagram.com',
                'linkedin' => 'https://linkedin.com',
            ],
        ]);
    }

    public function show(Media $media)
    {
        $media->load('category');

        return Inertia::render('Portfolio/Show', [
            'item' => $this->transformMedia($media),
        ]);
    }

    private function transformMedia(Media $item): array
    {
        return [
            'id' => $item->id,
            'title' => $item->title,
            'description' => $item->description,
            'file_type' => $item->file_type,
            'duration' => $item->duration,
            'url' => Storage::disk('public')->url($item->file_path),
            'category' => $item->category
                ? [
                    'id' => $item->category->id,
                    'name' => $item->category->name,
                    'slug' => $item->category->slug,
                ]
                : null,
        ];
    }
}
