<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Brand;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BrandController extends Controller
{
    public function index()
    {
        $brands = Brand::with('parent')
            ->orderBy('sequence')
            ->orderBy('name')
            ->get();

        return Inertia::render('Admin/Brand/Index', [
            'brands' => $brands,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Brand/Create', [
            'parents' => Brand::orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'parent_id' => 'nullable|exists:brands,id',
            'type' => 'nullable|string|max:255',
            'sequence' => 'nullable|integer|min:0',
        ]);

        Brand::create([
            'name' => $validated['name'],
            'parent_id' => $validated['parent_id'] ?: null,
            'type' => $validated['type'] ?? null,
            'sequence' => $validated['sequence'] ?? 0,
        ]);

        return redirect()->route('admin.brands.index');
    }

    public function destroy($id)
    {
        $brand = Brand::findOrFail($id);
        $brand->delete();

        return redirect()->route('admin.brands.index');
    }
}
