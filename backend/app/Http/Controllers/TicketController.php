<?php

namespace App\Http\Controllers;

use App\Models\Ticket;
use Illuminate\Http\Request;

class TicketController extends Controller
{
    public function index()
    {
        $tickets = Ticket::with(['user', 'category', 'assignedUser'])->latest()->get();
        return response()->json($tickets);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'subject' => 'required|string',
            'description' => 'required|string',
            'priority' => 'required|string',
            'category_id' => 'nullable|exists:categories,id',
        ]);

        $ticketCode = 'TCK-' . date('Y') . '-' . str_pad(Ticket::count() + 1, 4, '0', STR_PAD_LEFT);

        $ticket = Ticket::create([
            'ticket_code' => $ticketCode,
            'user_id' => $request->user()->id,
            'category_id' => $validated['category_id'] ?? null,
            'subject' => $validated['subject'],
            'description' => $validated['description'],
            'priority' => $validated['priority'],
            'status' => 'Open',
        ]);

        return response()->json(['message' => 'Ticket reported successfully', 'ticket' => $ticket], 201);
    }

    public function updateStatus(Request $request, $id)
    {
        $validated = $request->validate([
            'status' => 'required|string',
            'resolution_notes' => 'nullable|string',
        ]);

        $ticket = Ticket::findOrFail($id);
        $ticket->status = $validated['status'];
        
        if ($request->has('resolution_notes')) {
            $ticket->resolution_notes = $validated['resolution_notes'];
        }

        $ticket->save();

        return response()->json(['message' => 'Ticket status updated', 'ticket' => $ticket]);
    }
}