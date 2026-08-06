<?php

namespace Database\Seeders;

use App\Models\OfficeSupply;
use App\Models\OfficeSupplyRequest;
use App\Models\User;
use Illuminate\Database\Seeder;

class OfficeSupplySeeder extends Seeder
{
    public function run(): void
    {
        // 1. Ligtas na ilagay o kukunin ang supply item (iwas duplicate error)
        $supply = OfficeSupply::firstOrCreate(
            ['item_code' => 'SUP-001'],
            [
                'item_name' => 'Logitech USB Optical Mouse',
                'category' => 'Peripherals',
                'stock_quantity' => 50,
                'unit' => 'pcs',
                'reorder_level' => 10,
            ]
        );

        // 2. Lumikha ng sample request para sa user
        $user = User::first();
        if ($user) {
            OfficeSupplyRequest::firstOrCreate(
                ['request_code' => 'REQ-2026-0001'],
                [
                    'user_id' => $user->id,
                    'office_supply_id' => $supply->id,
                    'quantity' => 2,
                    'purpose' => 'Replacement for broken workstation mice in Assembly Line 2.',
                    'status' => 'Pending Manager Approval',
                ]
            );
        }
    }
}