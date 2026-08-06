<?php

namespace Database\Seeders;

use App\Models\Asset;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Department;
use App\Models\Location;
use Illuminate\Database\Seeder;

class AssetSeeder extends Seeder
{
    public function run(): void
    {
        $catLaptop = Category::where('name', 'Laptops & Workstations')->first();
        $catTesting = Category::where('name', 'Testing & Lab Equipment')->first();
        $deptIT = Department::where('code', 'IT')->first();
        $deptMFG = Department::where('code', 'MFG')->first();
        $brandDell = Brand::where('name', 'Dell')->first();
        $brandFluke = Brand::where('name', 'Fluke')->first();
        $locServer = Location::first();

        Asset::create([
            'asset_code' => 'AST-2026-0001',
            'name' => 'Dell Latitude 5420 Workstation',
            'serial_number' => 'SN-DELL-98231',
            'category_id' => $catLaptop ? $catLaptop->id : 1,
            'department_id' => $deptIT ? $deptIT->id : 1,
            'brand_id' => $brandDell ? $brandDell->id : 1,
            'location_id' => $locServer ? $locServer->id : 1,
            'purchase_date' => '2026-01-15',
            'warranty_expiry' => '2029-01-15',
            'condition' => 'Good',
            'status' => 'Available',
        ]);

        Asset::create([
            'asset_code' => 'AST-2026-0002',
            'name' => 'Fluke Digital Multimeter Calibrator',
            'serial_number' => 'SN-FLUKE-11029',
            'category_id' => $catTesting ? $catTesting->id : 2,
            'department_id' => $deptMFG ? $deptMFG->id : 2,
            'brand_id' => $brandFluke ? $brandFluke->id : 2,
            'location_id' => $locServer ? $locServer->id : 1,
            'purchase_date' => '2026-02-10',
            'warranty_expiry' => '2028-02-10',
            'condition' => 'New',
            'status' => 'Available',
        ]);
    }
}