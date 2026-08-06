import React, { useEffect, useState } from 'react';
import api from './api/axios';
import MainLayout from './components/layout/MainLayout';
import AssetInventory from './components/assets/AssetInventory';
import BorrowRequests from './components/borrowing/BorrowRequests';
import TicketList from './components/tickets/TicketList';
import MaintenanceList from './components/maintenance/MaintenanceList';
import OfficeSupplies from './components/supplies/OfficeSupplies';
import CommandPalette from './components/common/CommandPalette';
import UsersAndRoles from './components/users/UsersAndRoles';
import MasterData from './components/master/MasterData';
import ReportsAnalytics from './components/reports/ReportsAnalytics';
import { Forbidden403 } from './components/common/ErrorPages';
import { getDashboardConfigForRole } from './config/dashboardConfig';
import { getQuickActionsForRole } from './config/quickActionConfig';
import { isTabAllowed } from './config/permissionMatrix';
import Chart from 'react-apexcharts';
import { Box, Repeat, Ticket, Wrench, CheckCircle, TrendingUp, Search, PlusCircle } from 'lucide-react';
import './App.css';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [cmdOpen, setCmdOpen] = useState(false);

  // Live Dashboard Stats State
  const [dashStats, setDashStats] = useState<any>({
    metrics: { total_assets: 0, active_borrows: 0, open_tickets: 0, pending_approvals: 0 },
    chart: { labels: [], series: [] },
    role: 'Employee'
  });

  const userRole = user?.roles?.[0]?.name || user?.roles?.[0] || 'Employee';
  const roleDashConfig = getDashboardConfigForRole(userRole);
  const roleQuickActions = getQuickActionsForRole(userRole);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await api.post('/login', { email, password });
      const { access_token, user } = response.data;
      localStorage.setItem('token', access_token);
      setUser(user);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await api.post('/logout');
    } catch (e) {
      console.error(e);
    } finally {
      localStorage.removeItem('token');
      setUser(null);
    }
  };

  const fetchDashboardStats = async () => {
    try {
      const res = await api.get('/dashboard/stats');
      setDashStats(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    if (user) {
      fetchDashboardStats();
    }
  }, [user, activeTab]);

  const barChartOptions: any = {
    chart: { type: 'bar', toolbar: { show: false }, fontFamily: 'Inter, sans-serif' },
    colors: ['#2563eb', '#f59e0b'],
    plotOptions: { bar: { borderRadius: 4, columnWidth: '45%' } },
    dataLabels: { enabled: false },
    xaxis: { categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'] },
    legend: { position: 'top' },
  };

  const barChartSeries = [
    { name: 'Asset Requests', data: [12, 19, 15, 22, 18, 25, 30] },
    { name: 'Support Tickets', data: [5, 11, 8, 14, 10, 12, 15] },
  ];

  const donutChartOptions: any = {
    chart: { type: 'donut' },
    labels: dashStats.chart.labels.length ? dashStats.chart.labels : ['Laptops', 'Monitors'],
    colors: ['#2563eb', '#10b981', '#f59e0b', '#6366f1'],
    legend: { position: 'bottom' },
  };

  const donutChartSeries = dashStats.chart.series.length ? dashStats.chart.series : [1, 0];

  const renderIcon = (type: string) => {
    switch (type) {
      case 'box': return <Box className="w-6 h-6" />;
      case 'repeat': return <Repeat className="w-6 h-6" />;
      case 'ticket': return <Ticket className="w-6 h-6" />;
      case 'wrench': return <Wrench className="w-6 h-6" />;
      default: return <CheckCircle className="w-6 h-6" />;
    }
  };

  if (!user) {
    return (
      <div className="mirams-login-wrapper">
        <div className="mirams-login-hero">
          <div>
            <div className="mirams-hero-badge">
              <span className="mirams-hero-dot"></span>
              MIRAMS Enterprise Portal
            </div>
          </div>
          <div className="mirams-hero-content">
            <h1>Manufacturing Internal Request & Asset Management System</h1>
            <p>One centralized portal to request, report, track, and manage company assets and internal services efficiently.</p>
          </div>
          <div className="mirams-hero-footer">Internal Company Portal • Electronics Manufacturing Division</div>
        </div>

        <div className="mirams-login-form-side">
          <div className="mirams-login-card">
            <div className="mirams-logo-icon">M</div>
            <h2>Sign in</h2>
            <p>Enter your credentials to access your workspace.</p>
            <form onSubmit={handleLogin}>
              {error && <div className="mirams-error-alert">{error}</div>}
              <div className="mirams-form-group">
                <label className="mirams-form-label">Email Address</label>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@mirams.com" className="mirams-input" />
              </div>
              <div className="mirams-form-group">
                <label className="mirams-form-label">Password</label>
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="mirams-input" />
              </div>
              <button type="submit" disabled={loading} className="mirams-btn-primary">
                {loading ? 'Authenticating...' : 'Sign In to Portal'}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // Route Permission Guard Check
  if (activeTab !== 'dashboard' && !isTabAllowed(userRole, activeTab)) {
    return (
      <MainLayout user={user} onLogout={handleLogout} activeTab={activeTab} setActiveTab={setActiveTab}>
        <Forbidden403 onBack={() => setActiveTab('dashboard')} />
      </MainLayout>
    );
  }

  return (
    <MainLayout user={user} onLogout={handleLogout} activeTab={activeTab} setActiveTab={setActiveTab}>
      <div className="mirams-container">
        {activeTab === 'dashboard' ? (
          <div className="mirams-dashboard-content space-y-6">
            
            {/* Header Search & Dynamic Role Quick Actions */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
              <div 
                className="flex items-center gap-3 text-slate-400 text-sm cursor-pointer w-full sm:w-auto" 
                onClick={() => setCmdOpen(true)}
              >
                <Search className="w-4 h-4 text-blue-600" />
                <span>Quick Search or Jump to Module...</span>
                <kbd className="hidden sm:inline-block px-2 py-0.5 text-xs font-mono text-slate-500 bg-slate-100 border border-slate-200 rounded-md">
                  Ctrl + K
                </kbd>
              </div>

              {/* Dynamic Quick Actions per Role */}
              <div className="flex gap-2 w-full sm:w-auto justify-end">
                {roleQuickActions.map((qa) => (
                  <button 
                    key={qa.id}
                    onClick={() => setActiveTab(qa.tabTarget)} 
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 ${
                      qa.variant === 'red' ? 'bg-red-50 text-red-600 hover:bg-red-100' :
                      qa.variant === 'emerald' ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100' :
                      qa.variant === 'amber' ? 'bg-amber-50 text-amber-600 hover:bg-amber-100' :
                      'bg-blue-50 text-blue-600 hover:bg-blue-100'
                    }`}
                  >
                    <PlusCircle className="w-3.5 h-3.5" /> {qa.label}
                  </button>
                ))}
              </div>
            </div>

            {/* DYNAMIC KPI Metric Cards (Configured per Role) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {roleDashConfig.kpiCards.map((card) => {
                const metricVal = dashStats.metrics[card.metricKey] ?? 0;
                return (
                  <div 
                    key={card.id} 
                    className="mirams-card mirams-metric-card cursor-pointer hover:border-blue-300 transition" 
                    onClick={() => setActiveTab(card.targetTab)}
                  >
                    <div className="mirams-metric-info">
                      <p>{card.title}</p>
                      <h4>{metricVal}</h4>
                      <span className={`mirams-metric-badge ${
                        card.badgeType === 'warning' ? 'mirams-badge-warning' :
                        card.badgeType === 'danger' ? 'mirams-badge-info' :
                        'mirams-badge-success'
                      }`}>
                        <TrendingUp className="w-3 h-3 mr-1" /> {card.badgeLabel}
                      </span>
                    </div>
                    <div className="mirams-icon-wrapper mirams-icon-blue">
                      {renderIcon(card.iconType)}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* DYNAMIC Charts Row */}
            {(roleDashConfig.showBarChart || roleDashConfig.showDonutChart) && (
              <div className="mirams-charts-row">
                {roleDashConfig.showBarChart && (
                  <div className="mirams-card">
                    <h3 className="mirams-card-title">{roleDashConfig.barChartTitle}</h3>
                    <Chart options={barChartOptions} series={barChartSeries} type="bar" height={300} />
                  </div>
                )}
                {roleDashConfig.showDonutChart && (
                  <div className="mirams-card">
                    <h3 className="mirams-card-title">{roleDashConfig.donutChartTitle}</h3>
                    <Chart options={donutChartOptions} series={donutChartSeries} type="donut" height={300} />
                  </div>
                )}
              </div>
            )}

            <CommandPalette 
              isOpen={cmdOpen} 
              onClose={() => setCmdOpen(false)} 
              onSelectTab={setActiveTab} 
            />
          </div>
        ) : activeTab === 'assets' ? (
          <div className="mirams-dashboard-content"><AssetInventory /></div>
        ) : activeTab === 'borrowing' ? (
          <div className="mirams-dashboard-content"><BorrowRequests /></div>
        ) : activeTab === 'ticketing' ? (
          <div className="mirams-dashboard-content"><TicketList /></div>
        ) : activeTab === 'maintenance' ? (
          <div className="mirams-dashboard-content"><MaintenanceList /></div>
        ) : activeTab === 'supplies' ? (
          <div className="mirams-dashboard-content"><OfficeSupplies /></div>
        ) : activeTab === 'reports' ? (
          <div className="mirams-dashboard-content"><ReportsAnalytics /></div>
        ) : activeTab === 'users' ? (
          <div className="mirams-dashboard-content"><UsersAndRoles /></div>
        ) : activeTab === 'departments' ? (
          <div className="mirams-dashboard-content"><MasterData /></div>
        ) : (
          <div className="mirams-dashboard-content">
            <div className="mirams-module-placeholder">
              <h3>{activeTab.toUpperCase()} Module</h3>
              <p>This workspace module is synchronized and ready for integration.</p>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}