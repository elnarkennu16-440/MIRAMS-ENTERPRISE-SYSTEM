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
    Schema::create('office_supplies', function (Blueprint $table) {
        $table->id();
        $table->string('item_code')->unique(); // e.g. SUP-001
        $table->string('item_name');
        $table->string('category')->default('General Office'); // Stationery, Electronics, ID Badges
        $table->integer('stock_quantity')->default(0);
        $table->string('unit')->default('pcs'); // pcs, boxes, reams
        $table->integer('reorder_level')->default(10);
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('office_supplies');
    }
};
