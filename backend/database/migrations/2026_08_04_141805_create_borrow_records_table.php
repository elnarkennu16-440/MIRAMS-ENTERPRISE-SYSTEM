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
    Schema::create('borrow_records', function (Blueprint $table) {
        $table->id();
        $table->string('borrow_code')->unique(); // e.g., BRW-2026-0001
        $table->foreignId('user_id')->constrained()->onDelete('cascade'); // Borrower
        $table->foreignId('asset_id')->constrained()->onDelete('cascade');
        
        $table->text('reason');
        $table->date('start_date');
        $table->date('expected_return_date');
        $table->date('actual_return_date')->nullable();
        
        // Workflow States
        $table->enum('status', [
            'Pending Manager Approval',
            'Approved by Manager',
            'Rejected',
            'Released by Warehouse',
            'Returned',
            'Overdue'
        ])->default('Pending Manager Approval');
        
        $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
        $table->text('rejection_reason')->nullable();
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('borrow_records');
    }
};
