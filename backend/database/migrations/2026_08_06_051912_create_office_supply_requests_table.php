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
    Schema::create('office_supply_requests', function (Blueprint $table) {
        $table->id();
        $table->string('request_code')->unique(); // e.g. REQ-2026-0001
        $table->foreignId('user_id')->constrained()->onDelete('cascade');
        $table->foreignId('office_supply_id')->constrained()->onDelete('cascade');
        $table->integer('quantity');
        $table->text('purpose');
        $table->enum('status', [
            'Pending Manager Approval',
            'Approved by Manager',
            'Released by Warehouse',
            'Rejected'
        ])->default('Pending Manager Approval');
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('office_supply_requests');
    }
};
