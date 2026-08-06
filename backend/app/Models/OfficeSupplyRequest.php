<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class OfficeSupplyRequest extends Model
{
    use HasFactory;
    protected $fillable = ['request_code', 'user_id', 'office_supply_id', 'quantity', 'purpose', 'status'];

    public function user() { return $this->belongsTo(User::class); }
    public function supply() { return $this->belongsTo(OfficeSupply::class, 'office_supply_id'); }
}