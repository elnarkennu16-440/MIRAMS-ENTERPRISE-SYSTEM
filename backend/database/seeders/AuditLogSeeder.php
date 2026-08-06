<?php

namespace Database\Seeders;

use App\Models\AuditLog;
use App\Models\User;
use Illuminate\Database\Seeder;

class AuditLogSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::first();
        if ($admin) {
            AuditLog::create([
                'user_id' => $admin->id,
                'action' => 'SYSTEM_INIT',
                'module' => 'System',
                'description' => 'System initialized and database seeded successfully.',
                'ip_address' => '127.0.0.1'
            ]);

            AuditLog::create([
                'user_id' => $admin->id,
                'action' => 'CREATE_ASSET',
                'module' => 'Assets',
                'description' => 'Registered new asset: Dell Latitude 5420 Workstation (AST-2026-0001)',
                'ip_address' => '127.0.0.1'
            ]);
        }
    }
}