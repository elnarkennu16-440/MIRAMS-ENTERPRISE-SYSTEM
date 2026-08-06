export type UserRole = 
  | 'Super Admin' 
  | 'IT Admin' 
  | 'Warehouse Staff' 
  | 'Department Manager' 
  | 'Employee' 
  | 'Maintenance' 
  | 'HR' 
  | 'Executive Viewer';

// Permitted Navigation Tabs per Role
export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  'Super Admin': [
    'dashboard', 'assets', 'borrowing', 'ticketing', 
    'maintenance', 'supplies', 'reports', 'users', 'departments'
  ],
  'IT Admin': [
    'dashboard', 'assets', 'ticketing', 'maintenance', 'reports'
  ],
  'Warehouse Staff': [
    'dashboard', 'assets', 'borrowing', 'supplies', 'reports'
  ],
  'Department Manager': [
    'dashboard', 'borrowing', 'supplies', 'reports'
  ],
  'Employee': [
    'dashboard', 'borrowing', 'ticketing', 'supplies'
  ],
  'Maintenance': [
    'dashboard', 'maintenance', 'ticketing'
  ],
  'HR': [
    'dashboard', 'assets', 'reports'
  ],
  'Executive Viewer': [
    'dashboard', 'reports'
  ]
};

export function isTabAllowed(role: string, tabId: string): boolean {
  const allowedTabs = ROLE_PERMISSIONS[role as UserRole] || ROLE_PERMISSIONS['Employee'];
  return allowedTabs.includes(tabId);
}