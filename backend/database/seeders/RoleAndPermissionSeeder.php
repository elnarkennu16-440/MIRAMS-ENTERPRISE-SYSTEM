<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class RoleAndPermissionSeeder extends Seeder
{
    public function run(): void
    {
        // Reset cached roles and permissions
        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

        // Professional Role-Based Accounts & Secure Credentials Matrix
        $accounts = [
            [
                'role'     => 'Super Admin',
                'name'     => 'System Administrator',
                'email'    => 'admin@mirams.com',
                'password' => 'Admin@MIRAMS2026!',
            ],
            [
                'role'     => 'IT Admin',
                'name'     => 'IT Helpdesk Lead',
                'email'    => 'itadmin@mirams.com',
                'password' => 'ITDesk#2026',
            ],
            [
                'role'     => 'Warehouse Staff',
                'name'     => 'Warehouse Custodian',
                'email'    => 'warehouse@mirams.com',
                'password' => 'SupplyChain#2026',
            ],
            [
                'role'     => 'Department Manager',
                'name'     => 'Operations Manager',
                'email'    => 'manager@mirams.com',
                'password' => 'ManagerPass#2026',
            ],
            [
                'role'     => 'Employee',
                'name'     => 'Juan Dela Cruz',
                'email'    => 'employee@mirams.com',
                'password' => 'UserEmp#2026',
            ],
            [
                'role'     => 'Maintenance',
                'name'     => 'Facility Technician',
                'email'    => 'maintenance@mirams.com',
                'password' => 'RepairFacility#2026',
            ],
            [
                'role'     => 'HR',
                'name'     => 'HR Generalist',
                'email'    => 'hr@mirams.com',
                'password' => 'HRPortal#2026',
            ],
            [
                'role'     => 'Executive Viewer',
                'name'     => 'Executive Director',
                'email'    => 'executive@mirams.com',
                'password' => 'ExecSuite#2026',
            ],
        ];

        foreach ($accounts as $acc) {
            // 1. Siguraduhing umiiral ang Spatie Role
            $role = Role::firstOrCreate(['name' => $acc['role']]);

            // 2. Lumikha o i-update ang User Credentials
            $user = User::updateOrCreate(
                ['email' => $acc['email']],
                [
                    'name'     => $acc['name'],
                    'password' => Hash::make($acc['password']),
                ]
            );

            // 3. I-bind ang Spatie Role
            $user->syncRoles([$role]);
        }
    }
}