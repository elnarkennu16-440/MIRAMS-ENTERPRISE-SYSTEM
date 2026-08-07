<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            if (!Schema::hasColumn('users', 'status')) {
                $table->enum('status', ['pending', 'approved', 'rejected', 'suspended'])->default('pending')->after('password');
            }
            if (!Schema::hasColumn('users', 'department_name')) {
                $table->string('department_name')->nullable()->after('status');
            }
            if (!Schema::hasColumn('users', 'requested_role')) {
                $table->string('requested_role')->nullable()->after('department_name');
            }
            if (!Schema::hasColumn('users', 'rejection_reason')) {
                $table->text('rejection_reason')->nullable()->after('requested_role');
            }
            if (!Schema::hasColumn('users', 'approved_at')) {
                $table->timestamp('approved_at')->nullable()->after('rejection_reason');
            }
            if (!Schema::hasColumn('users', 'approved_by')) {
                $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete()->after('approved_at');
            }
        });

        // Ensure all existing seeded accounts are set to 'approved' for zero backward-compatibility issues
        \DB::table('users')->update(['status' => 'approved']);
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn([
                'status', 
                'department_name', 
                'requested_role', 
                'rejection_reason', 
                'approved_at', 
                'approved_by'
            ]);
        });
    }
};