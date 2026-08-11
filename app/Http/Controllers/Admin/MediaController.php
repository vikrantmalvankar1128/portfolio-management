<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Media;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class MediaController extends Controller
{
    public function index()
    {
        $media = Media::with('category')
            ->latest()
            ->get()
            ->map(function (Media $item) {
                return [
                    'id' => $item->id,
                    'title' => $item->title,
                    'description' => $item->description,
                    'file_name' => $item->file_name,
                    'file_type' => $item->file_type,
                    'mime_type' => $item->mime_type,
                    'file_size' => $item->file_size,
                    'url' => Storage::disk('public')->url($item->file_path),
                    'category' => $item->category
                        ? [
                            'id' => $item->category->id,
                            'name' => $item->category->name,
                        ]
                        : null,
                ];
            });

        return Inertia::render('Admin/Media/Index', [
            'media' => $media,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Media/Create', [
            'categories' => Category::orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'category_id' => 'nullable|exists:categories,id',
            'files' => 'required|array|min:1|max:20',
            'files.*' => 'required|file|mimes:jpg,jpeg,png,mp4,mov,webm|max:1024000',
            'durations' => 'nullable|array',
            'durations.*' => 'nullable|numeric|min:0',
        ]);

        $uploaded = [];
        $baseTitle = $validated['title'] ?? null;
        $files = $request->file('files');
        $fileCount = count($files);
        $durations = $validated['durations'] ?? [];

        foreach ($files as $index => $file) {
            $path = $file->store('media', 'public');

            $fileType = str_starts_with($file->getMimeType(), 'video')
                ? 'video'
                : 'image';

            $originalName = pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME);

            $title = $baseTitle
                ? ($fileCount > 1 ? "{$baseTitle} ".($index + 1) : $baseTitle)
                : $originalName;

            $duration = $fileType === 'video' && isset($durations[$index]) && $durations[$index] !== null
                ? round((float) $durations[$index], 2)
                : null;

            $uploaded[] = Media::create([
                'title' => $title,
                'description' => $validated['description'] ?? null,
                'category_id' => $validated['category_id'] ?: null,
                'file_name' => $file->getClientOriginalName(),
                'file_path' => $path,
                'mime_type' => $file->getMimeType(),
                'file_type' => $fileType,
                'file_size' => $file->getSize(),
                'duration' => $duration,
            ]);
        }

        if ($request->expectsJson()) {
            return response()->json([
                'message' => count($uploaded).' media file(s) uploaded successfully',
                'data' => $uploaded,
            ], 201);
        }

        return redirect()->route('admin.media.index');
    }
}
