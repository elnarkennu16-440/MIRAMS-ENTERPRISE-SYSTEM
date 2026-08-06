<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class OfficeSupply extends Model
{
    use HasFactory;
    protected $fillable = ['item_code', 'item_name', 'category', 'stock_quantity', 'unit', 'reorder_level'];
}