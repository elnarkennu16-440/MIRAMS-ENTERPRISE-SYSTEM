<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Department;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Unang tatakbo ang Master Data Seeder (Departments, Categories, Brands, Locations)
        $this->call([
            MasterDataSeeder::class,
            RoleAndPermissionSeeder::class,
        ]);

        // 2. Kunin ang na-seed nang Departments para sa Default Users
        $itDept = Department::where('code', 'IT')->first() ?? Department::firstOrCreate(['code' => 'IT'], ['name' => 'Information Technology']);
        $prodDept = Department::where('code', 'MFG')->first() ?? Department::firstOrCreate(['code' => 'MFG'], ['name' => 'Production & Manufacturing']);
        $whDept = Department::where('code', 'WHS')->first() ?? Department::firstOrCreate(['code' => 'WHS'], ['name' => 'Warehouse & Logistics']);

        // 3. Default Admin & System Users
        User::firstOrCreate(
            ['email' => 'admin@mirams.com'],
            [
                'name' => 'System Administrator',
                'password' => bcrypt('password'),
                'department_id' => $itDept->id
            ]
        );

        User::firstOrCreate(
            ['email' => 'manager@mirams.com'],
            [
                'name' => 'Dept Manager',
                'password' => bcrypt('password'),
                'department_id' => $prodDept->id
            ]
        );

        User::firstOrCreate(
            ['email' => 'warehouse@mirams.com'],
            [
                'name' => 'Warehouse Staff',
                'password' => bcrypt('password'),
                'department_id' => $whDept->id
            ]
        );

        // 4. Run Module Seeders (Ligtas na magse-seed ang AssetSeeder dahil may Categories/Brands/Locations na)
        $this->call([
            AssetSeeder::class,
            BorrowSeeder::class,
            TicketSeeder::class,
            MaintenanceSeeder::class,
            OfficeSupplySeeder::class,
            AuditLogSeeder::class,
        ]);
    }
}