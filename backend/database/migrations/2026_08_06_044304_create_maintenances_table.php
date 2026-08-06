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
    Schema::create('maintenances', function (Blueprint $table) {
        $table->id();
        $table->string('maintenance_code')->unique(); // e.g., MNT-2026-0001
        $table->foreignId('asset_id')->constrained()->onDelete('cascade');
        $table->foreignId('performed_by')->nullable()->constrained('users')->nullOnDelete();
        
        $table->enum('type', ['Preventive Maintenance', 'Repair', 'Calibration', 'Inspection'])->default('Repair');
        $table->text('issue_description');
        $table->text('action_taken')->nullable();
        
        $table->date('scheduled_date');
        $table->date('completion_date')->nullable();
        $table->decimal('cost', 10, 2)->default(0.00);
        
        $table->enum('status', ['Scheduled', 'In Progress', 'Completed', 'Cancelled'])->default('Scheduled');
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('maintenances');
    }
};
