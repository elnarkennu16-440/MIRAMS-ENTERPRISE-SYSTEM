<?php

namespace Database\Seeders;

use App\Models\Asset;
use App\Models\BorrowRecord;
use App\Models\User;
use Illuminate\Database\Seeder;

class BorrowSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::first();
        $asset = Asset::first();

        if ($user && $asset) {
            BorrowRecord::create([
                'borrow_code' => 'BRW-2026-0001',
                'user_id' => $user->id,
                'asset_id' => $asset->id,
                'reason' => 'Field testing for assembly line calibration.',
                'start_date' => '2026-08-05',
                'expected_return_date' => '2026-08-12',
                'status' => 'Pending Manager Approval',
            ]);
        }
    }
}