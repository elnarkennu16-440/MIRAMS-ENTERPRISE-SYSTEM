<?php

namespace App\Http\Controllers;

use App\Models\BorrowRecord;
use App\Models\Asset;
use Illuminate\Http\Request;

class BorrowController extends Controller
{
    // Fetch all borrow requests
    public function index()
    {
        $records = BorrowRecord::with(['user', 'asset', 'approver'])->latest()->get();
        return response()->json($records);
    }

    // Submit a new borrow request
    public function store(Request $request)
    {
        $validated = $request->validate([
            'asset_id' => 'required|exists:assets,id',
            'reason' => 'required|string',
            'start_date' => 'required|date',
            'expected_return_date' => 'required|date|after_or_equal:start_date',
        ]);

        $borrowCode = 'BRW-' . date('Y') . '-' . str_pad(BorrowRecord::count() + 1, 4, '0', STR_PAD_LEFT);

        $record = BorrowRecord::create([
            'borrow_code' => $borrowCode,
            'user_id' => $request->user()->id,
            'asset_id' => $validated['asset_id'],
            'reason' => $validated['reason'],
            'start_date' => $validated['start_date'],
            'expected_return_date' => $validated['expected_return_date'],
            'status' => 'Pending Manager Approval',
        ]);

        return response()->json(['message' => 'Borrow request submitted successfully', 'record' => $record], 201);
    }

    // Update Status (Approval Workflow)
    public function updateStatus(Request $request, $id)
    {
        $validated = $request->validate([
            'status' => 'required|string',
            'rejection_reason' => 'nullable|string',
        ]);

        $record = BorrowRecord::findOrFail($id);
        $record->status = $validated['status'];
        
        if ($request->has('rejection_reason')) {
            $record->rejection_reason = $validated['rejection_reason'];
        }

        if ($validated['status'] === 'Approved by Manager') {
            $record->approved_by = $request->user()->id;
        }

        // Auto-update Asset Status when Released or Returned
        if ($validated['status'] === 'Released by Warehouse') {
            $record->asset()->update(['status' => 'Borrowed']);
        } elseif ($validated['status'] === 'Returned') {
            $record->actual_return_date = now();
            $record->asset()->update(['status' => 'Available']);
        }

        $record->save();

        return response()->json(['message' => 'Status updated successfully', 'record' => $record]);
    }
}