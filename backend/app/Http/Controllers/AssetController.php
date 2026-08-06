<?php

namespace App\Http\Controllers;

use App\Models\Asset;
use Illuminate\Http\Request;

class AssetController extends Controller
{
    // Fetch all assets with relations
    public function index()
    {
        $assets = Asset::with(['category', 'department', 'brand', 'location'])->latest()->get();
        return response()->json($assets);
    }

    // Create new asset
    public function store(Request $request)
    {
        $validated = $request->validate([
            'asset_code' => 'required|unique:assets',
            'name' => 'required|string',
            'serial_number' => 'nullable|unique:assets',
            'category_id' => 'required|exists:categories,id',
            'department_id' => 'nullable|exists:departments,id',
            'brand_id' => 'nullable|exists:brands,id',
            'location_id' => 'nullable|exists:locations,id',
            'purchase_date' => 'nullable|date',
            'warranty_expiry' => 'nullable|date',
            'condition' => 'required|string',
            'status' => 'required|string',
            'notes' => 'nullable|string',
        ]);

        $asset = Asset::create($validated);
        return response()->json(['message' => 'Asset created successfully', 'asset' => $asset], 201);
    }
}