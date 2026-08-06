<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Maintenance extends Model
{
    use HasFactory;

    protected $fillable = [
        'maintenance_code',
        'asset_id',
        'performed_by',
        'type',
        'issue_description',
        'action_taken',
        'scheduled_date',
        'completion_date',
        'cost',
        'status',
    ];

    public function asset() { return $this->belongsTo(Asset::class); }
    public function technician() { return $this->belongsTo(User::class, 'performed_by'); }
}