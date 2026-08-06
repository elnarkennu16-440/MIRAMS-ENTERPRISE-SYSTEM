<?php

namespace App\Http\Controllers;

use App\Models\Asset;
use App\Models\BorrowRecord;
use App\Models\Ticket;
use App\Models\Maintenance;
use Illuminate\Http\Request;
use Barryvdh\DomPDF\Facade\Pdf;

class ReportController extends Controller
{
    // 1. Fetch Aggregated Report Data with Filters
    public function index(Request $request)
    {
        $startDate = $request->query('start_date');
        $endDate = $request->query('end_date');
        $departmentId = $request->query('department_id');

        // Asset Status Summary
        $assetStats = [
            'total' => Asset::count(),
            'available' => Asset::where('status', 'Available')->count(),
            'borrowed' => Asset::where('status', 'Borrowed')->count(),
            'maintenance' => Asset::where('status', 'In Maintenance')->count(),
        ];

        // Borrowing Records
        $borrows = BorrowRecord::with(['user', 'asset'])
            ->when($startDate && $endDate, fn($q) => $q->whereBetween('created_at', [$startDate, $endDate]))
            ->latest()
            ->get();

        // Support Ticket Stats
        $ticketStats = [
            'open' => Ticket::where('status', 'Open')->count(),
            'in_progress' => Ticket::where('status', 'In Progress')->count(),
            'resolved' => Ticket::where('status', 'Resolved')->count(),
        ];

        return response()->json([
            'asset_stats' => $assetStats,
            'borrows' => $borrows,
            'ticket_stats' => $ticketStats,
        ]);
    }

    // 2. Export Summary Report as PDF
    public function exportPdf()
    {
        $assets = Asset::with(['category', 'department'])->get();
        $borrows = BorrowRecord::with(['user', 'asset'])->get();

        $pdf = Pdf::loadView('reports.pdf_summary', [
            'assets' => $assets,
            'borrows' => $borrows,
            'generated_at' => now()->format('Y-m-d H:i:s')
        ]);

        return $pdf->download('MIRAMS_Summary_Report.pdf');
    }
}