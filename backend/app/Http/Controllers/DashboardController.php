<?php

namespace App\Http\Controllers;

use App\Models\Asset;
use App\Models\BorrowRecord;
use App\Models\Ticket;
use App\Models\OfficeSupplyRequest;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function stats(Request $request)
    {
        $user = $request->user();
        $userRole = $user->roles->first()?->name ?? 'Employee';

        // 1. Role-based metric filtering
        if ($userRole === 'Employee') {
            $activeBorrows = BorrowRecord::where('user_id', $user->id)->where('status', 'Approved')->count();
            $openTickets = Ticket::where('user_id', $user->id)->whereIn('status', ['Open', 'In Progress'])->count();
            $totalAssets = Asset::where('status', 'Available')->count();
            $pendingApprovals = OfficeSupplyRequest::where('user_id', $user->id)->where('status', 'Pending')->count();
        } else if ($userRole === 'Department Manager') {
            $activeBorrows = BorrowRecord::whereHas('user', fn($q) => $q->where('department_id', $user->department_id))->count();
            $openTickets = Ticket::whereHas('user', fn($q) => $q->where('department_id', $user->department_id))->count();
            $totalAssets = Asset::count();
            $pendingApprovals = BorrowRecord::where('status', 'Pending')->count();
        } else {
            // Super Admin, IT Admin, Warehouse, HR, Executive
            $totalAssets = Asset::count();
            $activeBorrows = BorrowRecord::where('status', 'Approved')->count();
            $openTickets = Ticket::whereIn('status', ['Open', 'In Progress'])->count();
            $pendingApprovals = BorrowRecord::where('status', 'Pending')->count();
        }

        // 2. Chart Dataset Breakdown
        $categories = Asset::with('category')->get()->groupBy(fn($a) => $a->category->name ?? 'Uncategorized');
        $labels = $categories->keys()->toArray();
        $series = $categories->map(fn($group) => $group->count())->values()->toArray();

        return response()->json([
            'metrics' => [
                'total_assets' => $totalAssets,
                'active_borrows' => $activeBorrows,
                'open_tickets' => $openTickets,
                'pending_approvals' => $pendingApprovals,
            ],
            'chart' => [
                'labels' => $labels,
                'series' => $series,
            ],
            'role' => $userRole
        ]);
    }
}