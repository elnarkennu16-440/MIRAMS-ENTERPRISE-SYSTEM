<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('assets', function (Blueprint $table) {
            $table->id();
            $table->string('asset_code')->unique(); // e.g. AST-2026-001
            $table->string('name');
            $table->string('serial_number')->nullable()->unique();

            // Foreign Keys (Linked to Phase 5 Master Tables)
            $table->foreignId('category_id')->constrained()->onDelete('cascade');
            $table->foreignId('department_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('brand_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('location_id')->nullable()->constrained()->nullOnDelete();

            $table->date('purchase_date')->nullable();
            $table->date('warranty_expiry')->nullable();

            // Enums based on specification
            $table->enum('condition', ['New', 'Good', 'Fair', 'Needs Repair', 'Broken'])->default('Good');
            $table->enum('status', ['Available', 'Borrowed', 'In Maintenance', 'Reserved', 'Disposed'])->default('Available');

            $table->text('notes')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('assets');
    }
};