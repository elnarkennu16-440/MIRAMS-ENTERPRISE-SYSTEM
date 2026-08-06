<?php

namespace App\Http\Controllers;

use App\Models\Maintenance;
use App\Models\Asset;
use Illuminate\Http\Request;

class MaintenanceController extends Controller
{
    public function index()
    {
        $records = Maintenance::with(['asset', 'technician'])->latest()->get();
        return response()->json($records);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'asset_id' => 'required|exists:assets,id',
            'type' => 'required|string',
            'issue_description' => 'required|string',
            'scheduled_date' => 'required|date',
            'cost' => 'nullable|numeric',
        ]);

        $code = 'MNT-' . date('Y') . '-' . str_pad(Maintenance::count() + 1, 4, '0', STR_PAD_LEFT);

        $maintenance = Maintenance::create([
            'maintenance_code' => $code,
            'asset_id' => $validated['asset_id'],
            'type' => $validated['type'],
            'issue_description' => $validated['issue_description'],
            'scheduled_date' => $validated['scheduled_date'],
            'cost' => $validated['cost'] ?? 0.00,
            'status' => 'Scheduled',
        ]);

        // Auto-update Asset status
        Asset::where('id', $validated['asset_id'])->update(['status' => 'In Maintenance']);

        return response()->json(['message' => 'Maintenance task created', 'maintenance' => $maintenance], 201);
    }

    public function updateStatus(Request $request, $id)
    {
        $validated = $request->validate([
            'status' => 'required|string',
            'action_taken' => 'nullable|string',
        ]);

        $task = Maintenance::findOrFail($id);
        $task->status = $validated['status'];

        if ($request->has('action_taken')) {
            $task->action_taken = $validated['action_taken'];
        }

        if ($validated['status'] === 'Completed') {
            $task->completion_date = now();
            $task->asset()->update(['status' => 'Available']);
        }

        $task->save();

        return response()->json(['message' => 'Maintenance status updated', 'maintenance' => $task]);
    }
}