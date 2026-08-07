<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Role;

class AuthController extends Controller
{
    /**
     * Secure Login Interceptor with Account Status Verification
     */
    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        $user = User::where('email', strtolower($credentials['email']))->first();

        // 1. Verify user existence & password match
        if (!$user || !Hash::check($credentials['password'], $user->password)) {
            return response()->json([
                'message' => 'Invalid corporate credentials. Please try again.'
            ], 401);
        }

        // Auto-fix guard: Ensure Super Admin always has status = approved & Spatie Super Admin role
        if ($user->email === 'admin@mirams.com') {
            $user->status = 'approved';
            $user->save();
            
            Role::firstOrCreate(['name' => 'Super Admin', 'guard_name' => 'web']);
            $user->syncRoles(['Super Admin']);
        }

        // 2. Account Status Gatekeeper
        if ($user->status === 'pending') {
            return response()->json([
                'status' => 'pending',
                'message' => 'Account Awaiting Approval. Your registration is currently under review by the Super Admin.'
            ], 403);
        }

        if ($user->status === 'rejected') {
            $reason = $user->rejection_reason ? " Reason: {$user->rejection_reason}" : "";
            return response()->json([
                'status' => 'rejected',
                'message' => "Registration Rejected. Your request was not approved by the Super Admin.{$reason}"
            ], 403);
        }

        if ($user->status === 'suspended') {
            return response()->json([
                'status' => 'suspended',
                'message' => 'Account Suspended. Your access has been deactivated by the Super Admin.'
            ], 403);
        }

        if ($user->status !== 'approved') {
            return response()->json([
                'status' => 'unauthorized',
                'message' => 'Unauthorized account status. Access denied.'
            ], 403);
        }

        // 3. Authenticate and generate Sanctum token
        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'access_token' => $token,
            'token_type' => 'Bearer',
            'user' => $user->load('roles'),
        ], 200);
    }

    /**
     * Public Multi-User Registration API
     */
    public function register(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email',
            'password' => 'required|string|min:8|confirmed',
            'department_name' => 'required|string|max:255',
            'requested_role' => 'required|string|not_in:Super Admin',
        ]);

        $allowedRoles = [
            'Employee',
            'Department Manager',
            'IT Admin',
            'Warehouse Staff',
            'Maintenance',
            'HR',
            'Executive Viewer'
        ];

        if (!in_array($validated['requested_role'], $allowedRoles)) {
            return response()->json([
                'message' => 'The selected requested role is restricted or invalid.'
            ], 422);
        }

        $user = User::create([
            'name' => $validated['name'],
            'email' => strtolower($validated['email']),
            'password' => Hash::make($validated['password']),
            'status' => 'pending',
            'department_name' => $validated['department_name'],
            'requested_role' => $validated['requested_role'],
        ]);

        return response()->json([
            'message' => 'Registration submitted successfully. Your account is currently awaiting Super Admin approval.',
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'status' => $user->status,
                'requested_role' => $user->requested_role,
            ]
        ], 201);
    }

    public function me(Request $request)
    {
        return response()->json($request->user()->load('roles'));
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Signed out successfully.'
        ], 200);
    }
}