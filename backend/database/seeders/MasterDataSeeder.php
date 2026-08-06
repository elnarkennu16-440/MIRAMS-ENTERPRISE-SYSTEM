<?php

namespace Database\Seeders;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Department;
use App\Models\Location;
use Illuminate\Database\Seeder;

class MasterDataSeeder extends Seeder
{
    public function run(): void
    {
        // Departments
        $departments = [
            ['name' => 'Information Technology', 'code' => 'IT'],
            ['name' => 'Human Resources', 'code' => 'HR'],
            ['name' => 'Warehouse & Logistics', 'code' => 'WHS'],
            ['name' => 'Production & Manufacturing', 'code' => 'MFG'],
            ['name' => 'Maintenance & Facilities', 'code' => 'MNT'],
        ];
        foreach ($departments as $dept) {
            Department::firstOrCreate(['code' => $dept['code']], $dept);
        }

        // Categories
        $categories = [
            ['name' => 'Laptops & Workstations', 'type' => 'asset'],
            ['name' => 'Monitors & Displays', 'type' => 'asset'],
            ['name' => 'Testing & Lab Equipment', 'type' => 'asset'],
            ['name' => 'Office Supplies', 'type' => 'supply'],
            ['name' => 'Hardware Repair Ticket', 'type' => 'ticket'],
        ];
        foreach ($categories as $cat) {
            Category::firstOrCreate(['name' => $cat['name']], $cat);
        }

        // Locations
        $locations = [
            ['name' => 'Main Server Room', 'building_floor' => 'Building A - 1st Floor'],
            ['name' => 'Production Assembly Line 1', 'building_floor' => 'Building B - Ground Floor'],
            ['name' => 'Executive Suite', 'building_floor' => 'Building A - 3rd Floor'],
        ];
        foreach ($locations as $loc) {
            Location::firstOrCreate(['name' => $loc['name']], $loc);
        }

        // Brands
        $brands = ['Dell', 'HP', 'Lenovo', 'Logitech', 'Zebra', 'Fluke'];
        foreach ($brands as $brand) {
            Brand::firstOrCreate(['name' => $brand]);
        }
    }
}