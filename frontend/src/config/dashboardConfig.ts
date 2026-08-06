import type { UserRole } from './permissionMatrix';

export interface KPICardConfig {
  id: string;
  title: string;
  metricKey: string;
  badgeLabel: string;
  badgeType: 'success' | 'warning' | 'info' | 'danger';
  iconType: 'box' | 'repeat' | 'ticket' | 'wrench' | 'check';
  targetTab: string;
}

export interface DashboardRoleConfig {
  welcomeTitle: string;
  kpiCards: KPICardConfig[];
  showBarChart: boolean;
  barChartTitle: string;
  showDonutChart: boolean;
  donutChartTitle: string;
}

export const DASHBOARD_ROLE_CONFIGS: Record<UserRole, DashboardRoleConfig> = {
  'Super Admin': {
    welcomeTitle: 'System Administrator Workspace',
    kpiCards: [
      { id: 'total-assets', title: 'Total Assets', metricKey: 'total_assets', badgeLabel: 'Live Inventory', badgeType: 'success', iconType: 'box', targetTab: 'assets' },
      { id: 'active-borrows', title: 'Active Borrows', metricKey: 'active_borrows', badgeLabel: 'Checked Out', badgeType: 'warning', iconType: 'repeat', targetTab: 'borrowing' },
      { id: 'open-tickets', title: 'Open Tickets', metricKey: 'open_tickets', badgeLabel: 'Active Helpdesk', badgeType: 'info', iconType: 'ticket', targetTab: 'ticketing' },
      { id: 'pending-approvals', title: 'Pending Approvals', metricKey: 'pending_approvals', badgeLabel: 'Action Required', badgeType: 'success', iconType: 'wrench', targetTab: 'supplies' },
    ],
    showBarChart: true,
    barChartTitle: 'Monthly Request & Ticket Trends',
    showDonutChart: true,
    donutChartTitle: 'Assets by Category (Live Database)',
  },

  'IT Admin': {
    welcomeTitle: 'IT Operations & Hardware Desk',
    kpiCards: [
      { id: 'total-assets', title: 'Managed Assets', metricKey: 'total_assets', badgeLabel: 'IT Managed', badgeType: 'success', iconType: 'box', targetTab: 'assets' },
      { id: 'open-tickets', title: 'Unresolved Tickets', metricKey: 'open_tickets', badgeLabel: 'High Priority', badgeType: 'danger', iconType: 'ticket', targetTab: 'ticketing' },
      { id: 'active-borrows', title: 'Borrows Tracked', metricKey: 'active_borrows', badgeLabel: 'In Field', badgeType: 'info', iconType: 'repeat', targetTab: 'borrowing' },
    ],
    showBarChart: true,
    barChartTitle: 'IT Helpdesk Ticket Resolution History',
    showDonutChart: true,
    donutChartTitle: 'Hardware Distribution by Category',
  },

  'Warehouse Staff': {
    welcomeTitle: 'Warehouse Inventory & Release Control',
    kpiCards: [
      { id: 'total-assets', title: 'Warehouse Stock', metricKey: 'total_assets', badgeLabel: 'Physical Count', badgeType: 'success', iconType: 'box', targetTab: 'assets' },
      { id: 'active-borrows', title: 'Borrows Out', metricKey: 'active_borrows', badgeLabel: 'Awaiting Return', badgeType: 'warning', iconType: 'repeat', targetTab: 'borrowing' },
      { id: 'pending-approvals', title: 'Pending Releases', metricKey: 'pending_approvals', badgeLabel: 'Dispatch Ready', badgeType: 'info', iconType: 'check', targetTab: 'supplies' },
    ],
    showBarChart: false,
    barChartTitle: '',
    showDonutChart: true,
    donutChartTitle: 'Inventory Stock Split',
  },

  'Department Manager': {
    welcomeTitle: 'Department Management & Approval Portal',
    kpiCards: [
      { id: 'pending-approvals', title: 'Pending Approvals', metricKey: 'pending_approvals', badgeLabel: 'Approval Needed', badgeType: 'warning', iconType: 'wrench', targetTab: 'borrowing' },
      { id: 'active-borrows', title: 'Dept Active Borrows', metricKey: 'active_borrows', badgeLabel: 'Staff Borrows', badgeType: 'info', iconType: 'repeat', targetTab: 'borrowing' },
    ],
    showBarChart: true,
    barChartTitle: 'Department Monthly Request Usage',
    showDonutChart: false,
    donutChartTitle: '',
  },

  'Employee': {
    welcomeTitle: 'Employee Self-Service Portal',
    kpiCards: [
      { id: 'active-borrows', title: 'My Borrowed Items', metricKey: 'active_borrows', badgeLabel: 'In My Possession', badgeType: 'info', iconType: 'repeat', targetTab: 'borrowing' },
      { id: 'open-tickets', title: 'My Open Tickets', metricKey: 'open_tickets', badgeLabel: 'Reported Issues', badgeType: 'warning', iconType: 'ticket', targetTab: 'ticketing' },
    ],
    showBarChart: false,
    barChartTitle: '',
    showDonutChart: false,
    donutChartTitle: '',
  },

  'Maintenance': {
    welcomeTitle: 'Equipment Maintenance & Repair Facility',
    kpiCards: [
      { id: 'open-tickets', title: 'Maintenance Tickets', metricKey: 'open_tickets', badgeLabel: 'Pending Repair', badgeType: 'danger', iconType: 'wrench', targetTab: 'ticketing' },
      { id: 'total-assets', title: 'Equipment In Service', metricKey: 'total_assets', badgeLabel: 'Active Tools', badgeType: 'success', iconType: 'box', targetTab: 'assets' },
    ],
    showBarChart: true,
    barChartTitle: 'Repair & Maintenance Workload',
    showDonutChart: false,
    donutChartTitle: '',
  },

  'HR': {
    welcomeTitle: 'Human Resources Asset Coordination',
    kpiCards: [
      { id: 'total-assets', title: 'Employee Assigned Assets', metricKey: 'total_assets', badgeLabel: 'Assigned', badgeType: 'info', iconType: 'box', targetTab: 'assets' },
    ],
    showBarChart: false,
    barChartTitle: '',
    showDonutChart: true,
    donutChartTitle: 'Asset Allocation by Department',
  },

  'Executive Viewer': {
    welcomeTitle: 'Executive Business Intelligence & Metrics',
    kpiCards: [
      { id: 'total-assets', title: 'Total Enterprise Assets', metricKey: 'total_assets', badgeLabel: 'Valuation Total', badgeType: 'success', iconType: 'box', targetTab: 'reports' },
      { id: 'active-borrows', title: 'Operational Asset Utilization', metricKey: 'active_borrows', badgeLabel: 'Active Deployments', badgeType: 'info', iconType: 'repeat', targetTab: 'reports' },
      { id: 'open-tickets', title: 'Helpdesk Workload', metricKey: 'open_tickets', badgeLabel: 'System Tickets', badgeType: 'warning', iconType: 'ticket', targetTab: 'reports' },
    ],
    showBarChart: true,
    barChartTitle: 'Enterprise Request & Utilization Trends',
    showDonutChart: true,
    donutChartTitle: 'Company Asset Category Breakdown',
  }
};

export function getDashboardConfigForRole(role: string): DashboardRoleConfig {
  return DASHBOARD_ROLE_CONFIGS[role as UserRole] || DASHBOARD_ROLE_CONFIGS['Employee'];
}