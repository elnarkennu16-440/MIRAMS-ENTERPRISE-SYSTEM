export interface QuickAction {
  id: string;
  label: string;
  tabTarget: string;
  variant: 'blue' | 'red' | 'emerald' | 'amber';
}

export const ROLE_QUICK_ACTIONS: Record<string, QuickAction[]> = {
  'Super Admin': [
    { id: 'borrow', label: '+ Borrow Asset', tabTarget: 'borrowing', variant: 'blue' },
    { id: 'ticket', label: '+ Report Ticket', tabTarget: 'ticketing', variant: 'red' },
  ],
  'IT Admin': [
    { id: 'add-asset', label: '+ Register Asset', tabTarget: 'assets', variant: 'blue' },
    { id: 'ticket', label: '+ Open Ticket', tabTarget: 'ticketing', variant: 'red' },
  ],
  'Warehouse Staff': [
    { id: 'release', label: 'Release Asset', tabTarget: 'borrowing', variant: 'amber' },
    { id: 'supplies', label: 'Approve Supplies', tabTarget: 'supplies', variant: 'emerald' },
  ],
  'Department Manager': [
    { id: 'approve-borrow', label: 'Review Requests', tabTarget: 'borrowing', variant: 'blue' },
    { id: 'reports', label: 'View Analytics', tabTarget: 'reports', variant: 'emerald' },
  ],
  'Employee': [
    { id: 'borrow', label: '+ Borrow Asset', tabTarget: 'borrowing', variant: 'blue' },
    { id: 'ticket', label: '+ Report Ticket', tabTarget: 'ticketing', variant: 'red' },
  ],
  'Maintenance': [
    { id: 'sched', label: 'Schedule Repair', tabTarget: 'maintenance', variant: 'amber' },
  ],
  'HR': [
    { id: 'assets', label: 'Employee Assets', tabTarget: 'assets', variant: 'blue' },
  ],
  'Executive Viewer': [
    { id: 'reports', label: 'Export PDF Report', tabTarget: 'reports', variant: 'emerald' },
  ]
};

export function getQuickActionsForRole(role: string): QuickAction[] {
  return ROLE_QUICK_ACTIONS[role] || ROLE_QUICK_ACTIONS['Employee'];
}