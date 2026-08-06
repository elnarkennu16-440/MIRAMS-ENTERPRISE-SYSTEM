<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Asset extends Model
{
    use HasFactory;

    protected $fillable = [
        'asset_code',
        'name',
        'serial_number',
        'category_id',
        'department_id',
        'brand_id',
        'location_id',
        'purchase_date',
        'warranty_expiry',
        'condition',
        'status',
        'notes',
    ];

    // Relationships
    public function category() { return $this->belongsTo(Category::class); }
    public function department() { return $this->belongsTo(Department::class); }
    public function brand() { return $this->belongsTo(Brand::class); }
    public function location() { return $this->belongsTo(Location::class); }
}