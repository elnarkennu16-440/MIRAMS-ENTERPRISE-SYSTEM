<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BorrowRecord extends Model
{
    use HasFactory;

    protected $fillable = [
        'borrow_code',
        'user_id',
        'asset_id',
        'reason',
        'start_date',
        'expected_return_date',
        'actual_return_date',
        'status',
        'approved_by',
        'rejection_reason',
    ];

    public function user() { return $this->belongsTo(User::class); }
    public function asset() { return $this->belongsTo(Asset::class); }
    public function approver() { return $this->belongsTo(User::class, 'approved_by'); }
}