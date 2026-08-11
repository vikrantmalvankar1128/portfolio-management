<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Media extends Model
{ 
    protected $fillable = [
        'title',
        'description',
        'file_name',
        'file_path',
        'mime_type',
        'file_type',
        'file_size',
        'duration',
        'category_id',
        'brand_id',
    ];

    protected function casts(): array
    {
        return [
            'duration' => 'float',
            'file_size' => 'integer',
        ];
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function brand()
    {
        return $this->belongsTo(Brand::class);
    }

    public function scopeReels($query)
    {
        return $query
            ->where('file_type', 'video')
            ->whereNotNull('duration')
            ->where('duration', '>', 0)
            ->where('duration', '<', 25);
    }
}