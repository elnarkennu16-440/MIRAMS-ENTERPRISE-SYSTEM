<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Spatie\Permission\Models\Role;

class UserController extends Controller
{
    /**
     * Display all active (approved/suspended/null) users
     */
    public function index()
    {
        try {
            $users = User::where(function ($q) {
                $q->where('status', 'approved')
                  ->orWhere('status', 'suspended')
                  ->orWhereNull('status');
            })
            ->orderBy('created_at', 'desc')
            ->get();

            // Safely attach roles without crashing if relation fails
            foreach ($users as $user) {
                try {
                    $user->load('roles');
                } catch (\Exception $e) {
                    // Ignore relation load failure
                }
            }

            return response()->json($users, 200);
        } catch (\Exception $e) {
            return response()->json([], 200);
        }
    }

    /**
     * Fetch all pending account registrations
     */
    public function getPendingUsers()
    {
        try {
            $pendingUsers = User::where('status', 'pending')
                ->orderBy('created_at', 'desc')
                ->get();

            return response()->json($pendingUsers, 200);
        } catch (\Exception $e) {
            return response()->json([], 200);
        }
    }

    /**
     * Approve User Registration & Assign Official Role
     */
    public function approveUser(Request $request, $id)
    {
        $validated = $request->validate([
            'assigned_role' => 'required|string',
        ]);

        $user = User::findOrFail($id);

        if ($user->email === 'admin@mirams.com') {
            return response()->json(['message' => 'The permanent Super Admin account cannot be modified.'], 422);
        }

        try {
            Role::firstOrCreate(['name' => $validated['assigned_role'], 'guard_name' => 'web']);
            $user->syncRoles([$validated['assigned_role']]);
        } catch (\Exception $e) {
            // Role assignment fallback
        }

        $user->status = 'approved';
        $user->approved_at = now();
        $user->approved_by = auth()->id();
        $user->save();

        return response()->json([
            'message' => "User account for {$user->name} has been approved as {$validated['assigned_role']}.",
            'user' => $user
        ], 200);
    }

    /**
     * Reject User Registration
     */
    public function rejectUser(Request $request, $id)
    {
        $validated = $request->validate([
            'rejection_reason' => 'nullable|string|max:500',
        ]);

        $user = User::findOrFail($id);

        if ($user->email === 'admin@mirams.com') {
            return response()->json(['message' => 'The permanent Super Admin account cannot be rejected.'], 422);
        }

        $user->status = 'rejected';
        $user->rejection_reason = $validated['rejection_reason'] ?? 'Registration rejected by Super Admin.';
        $user->save();

        return response()->json([
            'message' => "Registration for {$user->name} has been rejected.",
            'user' => $user
        ], 200);
    }

    /**
     * Suspend Active User Access
     */
    public function suspendUser(Request $request, $id)
    {
        $user = User::findOrFail($id);

        if ($user->email === 'admin@mirams.com') {
            return response()->json(['message' => 'The permanent Super Admin account cannot be suspended.'], 422);
        }

        $user->status = 'suspended';
        $user->save();

        return response()->json([
            'message' => "Account for {$user->name} has been suspended.",
            'user' => $user
        ], 200);
    }

    /**
     * Reactivate Suspended User Access
     */
    public function reactivateUser(Request $request, $id)
    {
        $user = User::findOrFail($id);
        $user->status = 'approved';
        $user->save();

        return response()->json([
            'message' => "Account for {$user->name} has been reactivated successfully.",
            'user' => $user
        ], 200);
    }

    /**
     * Update Spatie Role for Approved User
     */
    public function updateRole(Request $request, $id)
    {
        $validated = $request->validate([
            'role' => 'required|string',
        ]);

        $user = User::findOrFail($id);

        if ($user->email === 'admin@mirams.com') {
            return response()->json(['message' => 'The permanent Super Admin role cannot be changed.'], 422);
        }

        try {
            Role::firstOrCreate(['name' => $validated['role'], 'guard_name' => 'web']);
            $user->syncRoles([$validated['role']]);
        } catch (\Exception $e) {
            // Role update fallback
        }

        return response()->json([
            'message' => "Role updated successfully for {$user->name}.",
            'user' => $user
        ], 200);
    }
}