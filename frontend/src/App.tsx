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
import ScrollToTop from './components/common/ScrollToTop';

// Public Corporate Website Components (Phase 15, 17, 18 & 19)
import PublicNavbar from './components/public/PublicNavbar';
import PublicFooter from './components/public/PublicFooter';
import HomePage from './components/public/HomePage';
import RegisterPage from './components/public/RegisterPage';

import { AboutPage, CapabilitiesPage, ContactPage } from './components/public/PublicSubPages';

import { getDashboardConfigForRole } from './config/dashboardConfig';
import { getQuickActionsForRole } from './config/quickActionConfig';
import { isTabAllowed } from './config/permissionMatrix';
import Chart from 'react-apexcharts';
import { Box, Repeat, Ticket, Wrench, CheckCircle, TrendingUp, Search, PlusCircle, ArrowLeft, Lock, Shield, UserPlus, Clock, XCircle, AlertTriangle } from 'lucide-react';
import './App.css';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [accountStatusError, setAccountStatusError] = useState<{ status: string; message: string } | null>(null);
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [cmdOpen, setCmdOpen] = useState(false);

  // Public Corporate Navigation State
  const [publicView, setPublicView] = useState<'home' | 'about' | 'features' | 'contact' | 'login' | 'register'>('home');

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
    setAccountStatusError(null);
    setLoading(true);

    try {
      const response = await api.post('/login', { email, password });
      const { access_token, user } = response.data;
      localStorage.setItem('token', access_token);
      setUser(user);
    } catch (err: any) {
      if (err.response?.status === 403 && err.response?.data?.status) {
        setAccountStatusError({
          status: err.response.data.status,
          message: err.response.data.message
        });
      } else {
        setError(err.response?.data?.message || 'Invalid credentials. Please try again.');
      }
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
      setPublicView('home');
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
    colors: ['#f59e0b', '#ea580c'],
    plotOptions: { bar: { borderRadius: 4, columnWidth: '40%' } },
    dataLabels: { enabled: false },
    xaxis: { categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'] },
    legend: { position: 'top', fontSize: '11px' },
  };

  const barChartSeries = [
    { name: 'Asset Requests', data: [12, 19, 15, 22, 18, 25, 30] },
    { name: 'Support Tickets', data: [5, 11, 8, 14, 10, 12, 15] },
  ];

  const donutChartOptions: any = {
    chart: { type: 'donut' },
    labels: dashStats.chart.labels.length ? dashStats.chart.labels : ['Laptops', 'Monitors'],
    colors: ['#f59e0b', '#10b981', '#3b82f6', '#6366f1'],
    legend: { position: 'bottom', fontSize: '11px' },
  };

  const donutChartSeries = dashStats.chart.series.length ? dashStats.chart.series : [1, 0];

  const renderIcon = (type: string) => {
    switch (type) {
      case 'box': return <Box className="w-5 h-5" />;
      case 'repeat': return <Repeat className="w-5 h-5" />;
      case 'ticket': return <Ticket className="w-5 h-5" />;
      case 'wrench': return <Wrench className="w-5 h-5" />;
      default: return <CheckCircle className="w-5 h-5" />;
    }
  };

  // ==========================================
  // 1. PUBLIC WEBSITE, REGISTRATION & LOGIN (PHASE 15, 17, 18 & 19)
  // ==========================================
  if (!user) {
    if (publicView === 'register') {
      return (
        <RegisterPage 
          onBackToLogin={() => setPublicView('login')} 
          onGoToHome={() => setPublicView('home')} 
        />
      );
    }

    if (publicView === 'login') {
      return (
        <div className="min-h-screen bg-slate-950 flex flex-col md:flex-row text-white font-sans max-w-full overflow-x-hidden">
          
          {/* Left Side: Manufacturing Hero Brand Side */}
          <div className="relative md:w-1/2 min-h-[40vh] md:min-h-screen flex flex-col justify-between p-6 md:p-12 overflow-hidden border-b md:border-b-0 md:border-r border-slate-800/80">
            <div className="absolute inset-0 z-0">
              <img src="/hero-bg.jpg" alt="Manufacturing Floor" className="w-full h-full object-cover opacity-35 brightness-75 contrast-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>
            </div>

            <div className="relative z-10">
              <button 
                onClick={() => setPublicView('home')} 
                className="px-4 py-2 rounded-xl bg-slate-950/80 border border-slate-700/80 text-slate-200 hover:text-amber-400 font-bold text-xs uppercase tracking-wider flex items-center gap-2 backdrop-blur-md transition shadow-lg"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Corporate Portal
              </button>
            </div>

            <div className="relative z-10 space-y-4 max-w-lg my-auto pt-8">
              <div className="mb-2">
                <img src="/logo.png" alt="MIRAMS Enterprise Logo" className="h-10 sm:h-12 w-auto object-contain" />
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-white leading-tight">
                MIRAMS Enterprise Gateway
              </h1>
              <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-medium">
                Authorized internal portal for electronics manufacturing asset control, helpdesk ticketing, and facility management.
              </p>
            </div>

            <div className="relative z-10 text-[11px] text-slate-400 font-medium">
              Electronics Division • MIRAMS Production Build v15.3
            </div>
          </div>

          {/* Right Side: Modern Login Card with Status Interceptor Alerts */}
          <div className="md:w-1/2 flex items-center justify-center p-6 md:p-12 bg-slate-950">
            <div className="max-w-md w-full p-6 sm:p-8 md:p-10 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-6">
              
              <div className="space-y-2 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-[11px] font-bold uppercase tracking-wider">
                  <Shield className="w-3.5 h-3.5" /> Secure Workspace
                </div>
                <h2 className="text-2xl font-black text-white">Sign In</h2>
                <p className="text-xs text-slate-400">Enter your corporate credentials to access your workspace.</p>
              </div>

              {/* Phase 17.3 Backend Account Status Alert Display */}
              {accountStatusError && (
                <div className={`p-4 rounded-2xl border flex gap-3 items-start animate-fadeIn ${
                  accountStatusError.status === 'pending' ? 'bg-amber-500/10 border-amber-500/30 text-amber-300' :
                  accountStatusError.status === 'rejected' ? 'bg-red-500/10 border-red-500/30 text-red-300' :
                  'bg-orange-500/10 border-orange-500/30 text-orange-300'
                }`}>
                  {accountStatusError.status === 'pending' && <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />}
                  {accountStatusError.status === 'rejected' && <XCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />}
                  {accountStatusError.status === 'suspended' && <AlertTriangle className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />}
                  
                  <div className="space-y-1">
                    <p className="text-xs font-bold uppercase tracking-wider">
                      {accountStatusError.status === 'pending' ? 'Account Pending Approval' :
                       accountStatusError.status === 'rejected' ? 'Registration Rejected' :
                       'Account Suspended'}
                    </p>
                    <p className="text-xs leading-relaxed opacity-90">{accountStatusError.message}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                {error && <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center font-semibold">{error}</div>}
                
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">Corporate Email</label>
                  <input 
                    type="email" 
                    required 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    placeholder="admin@mirams.com" 
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-amber-500 focus:outline-none transition" 
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">Password</label>
                  <input 
                    type="password" 
                    required 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    placeholder="••••••••" 
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-amber-500 focus:outline-none transition" 
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={loading} 
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-black text-xs uppercase tracking-widest transition flex items-center justify-center gap-2 shadow-xl shadow-orange-500/20"
                >
                  <Lock className="w-3.5 h-3.5" /> {loading ? 'Authenticating...' : 'Sign In to Workspace'}
                </button>
              </form>

              {/* Phase 17.5 Create Account Gateway Trigger */}
              <div className="pt-2 text-center border-t border-slate-800/80">
                <p className="text-xs text-slate-400">
                  Don't have an enterprise account?{' '}
                  <button 
                    onClick={() => setPublicView('register')} 
                    className="text-amber-400 font-bold hover:underline inline-flex items-center gap-1"
                  >
                    <UserPlus className="w-3.5 h-3.5" /> Create Account
                  </button>
                </p>
              </div>

            </div>
          </div>

        </div>
      );
    }

    return (
      <div className="bg-slate-950 min-h-screen text-slate-100 font-sans max-w-full overflow-x-hidden">
        {/* Phase 18.6 Scroll Position Reset Integration */}
        <ScrollToTop currentView={publicView} />

        <PublicNavbar 
          currentView={publicView} 
          setCurrentView={(v: any) => setPublicView(v)} 
          onGoToLogin={() => setPublicView('login')} 
        />
        
        {publicView === 'home' && (
          <HomePage 
            onGoToLogin={() => setPublicView('login')} 
            setCurrentView={(v: any) => setPublicView(v)} 
          />
        )}

        {publicView === 'about' && <div className="pt-24 px-4 sm:px-6"><AboutPage onGoToLogin={() => setPublicView('login')} /></div>}
        {publicView === 'features' && <div className="pt-24 px-4 sm:px-6"><CapabilitiesPage onGoToLogin={() => setPublicView('login')} /></div>}
        {publicView === 'contact' && <div className="pt-24 px-4 sm:px-6"><ContactPage /></div>}

        <PublicFooter 
          setCurrentView={(v: any) => setPublicView(v)} 
          onGoToLogin={() => setPublicView('login')} 
        />
      </div>
    );
  }

  // ==========================================
  // 2. INTERNAL PORTAL (AUTHENTICATED WORKSPACE - PHASE 19 COMPACT DENSITY)
  // ==========================================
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
          <div className="mirams-dashboard-content space-y-4">
            
            {/* Header Search & Dynamic Role Quick Actions (Phase 19.9 Compact Optimization) */}
            <div className="bg-slate-900/90 p-2.5 rounded-2xl border border-slate-800/80 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-2.5 backdrop-blur-md">
              <div 
                className="flex items-center gap-2.5 text-slate-400 text-xs cursor-pointer w-full sm:w-auto hover:text-slate-200 transition bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800" 
                onClick={() => setCmdOpen(true)}
              >
                <Search className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="font-semibold truncate text-[11px]">Quick Search or Jump to Module...</span>
                <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[9px] font-mono text-slate-400 bg-slate-900 border border-slate-800 rounded">
                  Ctrl + K
                </kbd>
              </div>

              {/* Dynamic Quick Actions per Role */}
              <div className="flex flex-wrap gap-1.5 w-full sm:w-auto justify-end">
                {roleQuickActions.map((qa) => (
                  <button 
                    key={qa.id}
                    onClick={() => setActiveTab(qa.tabTarget)} 
                    className="px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold transition flex items-center gap-1 bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/30 text-amber-400 hover:bg-amber-500/20 shadow-sm"
                  >
                    <PlusCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" /> {qa.label}
                  </button>
                ))}
              </div>
            </div>

            {/* DYNAMIC KPI Metric Cards (Phase 19.10 - 80% Visual Density Grid) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {roleDashConfig.kpiCards.map((card) => {
                const metricVal = dashStats.metrics[card.metricKey] ?? 0;
                return (
                  <div 
                    key={card.id} 
                    className="mirams-card mirams-metric-card cursor-pointer hover:border-amber-500/50 transition" 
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
                        <TrendingUp className="w-2.5 h-2.5 mr-1 inline" /> {card.badgeLabel}
                      </span>
                    </div>
                    <div className="mirams-icon-wrapper mirams-icon-blue">
                      {renderIcon(card.iconType)}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* DYNAMIC Charts Row (Phase 19.11 - Compact Height 240px) */}
            {(roleDashConfig.showBarChart || roleDashConfig.showDonutChart) && (
              <div className="mirams-charts-row grid grid-cols-1 lg:grid-cols-2 gap-3">
                {roleDashConfig.showBarChart && (
                  <div className="mirams-card p-3.5">
                    <h3 className="mirams-card-title text-[11px] font-black text-white uppercase tracking-wider mb-2">{roleDashConfig.barChartTitle}</h3>
                    <Chart 
                      options={{
                        ...barChartOptions,
                        chart: { ...barChartOptions.chart, foreColor: '#94a3b8' },
                        grid: { borderColor: '#1e293b' }
                      }} 
                      series={barChartSeries} 
                      type="bar" 
                      height={240} 
                    />
                  </div>
                )}
                {roleDashConfig.showDonutChart && (
                  <div className="mirams-card p-3.5">
                    <h3 className="mirams-card-title text-[11px] font-black text-white uppercase tracking-wider mb-2">{roleDashConfig.donutChartTitle}</h3>
                    <Chart 
                      options={{
                        ...donutChartOptions,
                        chart: { ...donutChartOptions.chart, foreColor: '#94a3b8' },
                        stroke: { colors: ['#0f172a'] }
                      }} 
                      series={donutChartSeries} 
                      type="donut" 
                      height={240} 
                    />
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
            <div className="mirams-module-placeholder p-6">
              <h3 className="text-sm font-extrabold">{activeTab.toUpperCase()} Module</h3>
              <p className="text-xs text-slate-400">This workspace module is synchronized and ready for integration.</p>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}