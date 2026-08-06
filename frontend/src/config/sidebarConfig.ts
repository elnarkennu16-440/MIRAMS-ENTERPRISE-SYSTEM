import { 
  LayoutDashboard, 
  Box, 
  Repeat, 
  Ticket, 
  Wrench, 
  ShoppingCart, 
  BarChart3, 
  Users, 
  Building2 
} from 'lucide-react';
import { isTabAllowed } from './permissionMatrix';

export interface NavItem {
  id: string;
  name: string;
  icon: any;
}

export const ALL_NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
  { id: 'assets', name: 'Asset Inventory', icon: Box },
  { id: 'borrowing', name: 'Borrow Requests', icon: Repeat },
  { id: 'ticketing', name: 'IT Support Tickets', icon: Ticket },
  { id: 'maintenance', name: 'Maintenance', icon: Wrench },
  { id: 'supplies', name: 'Office Supplies', icon: ShoppingCart },
  { id: 'reports', name: 'Reports & Analytics', icon: BarChart3 },
  { id: 'users', name: 'Users & Roles', icon: Users },
  { id: 'departments', name: 'Departments & Master', icon: Building2 },
];

export function getSidebarItemsForRole(role: string): NavItem[] {
  return ALL_NAV_ITEMS.filter(item => isTabAllowed(role, item.id));
}