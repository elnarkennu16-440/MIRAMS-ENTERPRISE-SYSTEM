<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\AssetController;
use App\Http\Controllers\BorrowController;
use App\Http\Controllers\TicketController;
use App\Http\Controllers\MaintenanceController;
use App\Http\Controllers\OfficeSupplyRequestController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\DepartmentController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\BrandController;
use App\Http\Controllers\LocationController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\AuditLogController;
use App\Http\Controllers\ReportController;

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/
Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);

/*
|--------------------------------------------------------------------------
| Protected Routes (Sanctum Authenticated)
|--------------------------------------------------------------------------
*/
Route::middleware('auth:sanctum')->group(function () {

    // --- Auth Endpoints ---
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);

    // --- Master Data Lookups ---
    Route::get('/categories', [CategoryController::class, 'index']);
    Route::get('/departments', [DepartmentController::class, 'index']);
    Route::get('/brands', [BrandController::class, 'index']);
    Route::get('/locations', [LocationController::class, 'index']);

    // --- Core Operations Endpoints ---
    Route::get('/assets', [AssetController::class, 'index']);
    Route::post('/assets', [AssetController::class, 'store']);

    Route::get('/borrows', [BorrowController::class, 'index']);
    Route::post('/borrows', [BorrowController::class, 'store']);
    Route::patch('/borrows/{id}/status', [BorrowController::class, 'updateStatus']);

    Route::get('/tickets', [TicketController::class, 'index']);
    Route::post('/tickets', [TicketController::class, 'store']);
    Route::patch('/tickets/{id}/status', [TicketController::class, 'updateStatus']);

    Route::get('/maintenances', [MaintenanceController::class, 'index']);
    Route::post('/maintenances', [MaintenanceController::class, 'store']);
    Route::patch('/maintenances/{id}/status', [MaintenanceController::class, 'updateStatus']);

    Route::get('/office-supplies', [OfficeSupplyRequestController::class, 'index']);
    Route::post('/office-supplies', [OfficeSupplyRequestController::class, 'store']);
    Route::patch('/office-supplies/{id}/status', [OfficeSupplyRequestController::class, 'updateStatus']);   

    Route::get('/dashboard/stats', [DashboardController::class, 'stats']);

    Route::get('/notifications', [NotificationController::class, 'index']);
    Route::patch('/notifications/{id}/read', [NotificationController::class, 'markAsRead']);
    Route::post('/notifications/read-all', [NotificationController::class, 'markAllRead']);

    // --- User Administration & Approval Endpoints ---
    Route::get('/users', [UserController::class, 'index']);
    Route::get('/users/pending', [UserController::class, 'getPendingUsers']);
    Route::post('/users/{id}/approve', [UserController::class, 'approveUser']);
    Route::post('/users/{id}/reject', [UserController::class, 'rejectUser']);
    Route::post('/users/{id}/suspend', [UserController::class, 'suspendUser']);
    Route::post('/users/{id}/reactivate', [UserController::class, 'reactivateUser']);
    Route::patch('/users/{id}/role', [UserController::class, 'updateRole']);

    // --- PROTECTED ELEVATED ROUTES ---
    Route::get('/reports', [ReportController::class, 'index']);
    Route::get('/reports/export-pdf', [ReportController::class, 'exportPdf']);  

    Route::post('/departments', [DepartmentController::class, 'store']);
    Route::post('/categories', [CategoryController::class, 'store']);
    Route::post('/brands', [BrandController::class, 'store']);
    Route::post('/locations', [LocationController::class, 'store']);
    Route::get('/audit-logs', [AuditLogController::class, 'index']);
});