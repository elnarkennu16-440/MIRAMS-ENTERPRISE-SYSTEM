<?php

namespace Database\Seeders;

use App\Models\Ticket;
use App\Models\User;
use Illuminate\Database\Seeder;

class TicketSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::first();

        if ($user) {
            Ticket::create([
                'ticket_code' => 'TCK-2026-0001',
                'user_id' => $user->id,
                'subject' => 'Assembly Line Barcode Scanner Not Connecting',
                'description' => 'The USB barcode scanner on Line 3 fails to detect COM port signals.',
                'priority' => 'High',
                'status' => 'Open',
            ]);
        }
    }
}