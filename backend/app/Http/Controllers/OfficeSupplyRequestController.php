<?php

namespace App\Http\Controllers;

use App\Models\OfficeSupply;
use App\Models\OfficeSupplyRequest;
use Illuminate\Http\Request;

class OfficeSupplyRequestController extends Controller
{
    public function index()
    {
        $requests = OfficeSupplyRequest::with(['user', 'supply'])->latest()->get();
        $supplies = OfficeSupply::all();
        return response()->json(['requests' => $requests, 'supplies' => $supplies]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'office_supply_id' => 'required|exists:office_supplies,id',
            'quantity' => 'required|integer|min:1',
            'purpose' => 'required|string|min:5|max:300',
        ]);

        $code = 'REQ-' . date('Y') . '-' . str_pad(OfficeSupplyRequest::count() + 1, 4, '0', STR_PAD_LEFT);

        $supplyReq = OfficeSupplyRequest::create([
            'request_code' => $code,
            'user_id' => $request->user()->id,
            'office_supply_id' => $validated['office_supply_id'],
            'quantity' => $validated['quantity'],
            'purpose' => $validated['purpose'],
            'status' => 'Pending Manager Approval',
        ]);

        return response()->json(['message' => 'Supply request submitted', 'data' => $supplyReq], 201);
    }

    public function updateStatus(Request $request, $id)
    {
        $validated = $request->validate([
            'status' => 'required|string'
        ]);

        $req = OfficeSupplyRequest::findOrFail($id);
        $req->status = $validated['status'];

        // Automatic Stock Deduction when Released by Warehouse
        if ($validated['status'] === 'Released by Warehouse') {
            $supply = OfficeSupply::findOrFail($req->office_supply_id);
            if ($supply->stock_quantity >= $req->quantity) {
                $supply->decrement('stock_quantity', $req->quantity);
            } else {
                return response()->json(['message' => 'Insufficient warehouse stock!'], 422);
            }
        }

        $req->save();
        return response()->json(['message' => 'Request updated successfully']);
    }
}