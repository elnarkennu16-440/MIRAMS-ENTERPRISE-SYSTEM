<?php

namespace Database\Seeders;

use App\Models\Asset;
use App\Models\Maintenance;
use Illuminate\Database\Seeder;

class MaintenanceSeeder extends Seeder
{
    public function run(): void
    {
        $asset = Asset::first();

        if ($asset) {
            Maintenance::create([
                'maintenance_code' => 'MNT-2026-0001',
                'asset_id' => $asset->id,
                'type' => 'Preventive Maintenance',
                'issue_description' => 'Quarterly thermal paste re-application and fan dust cleanout.',
                'scheduled_date' => '2026-08-10',
                'cost' => 1500.00,
                'status' => 'Scheduled',
            ]);
        }
    }
}