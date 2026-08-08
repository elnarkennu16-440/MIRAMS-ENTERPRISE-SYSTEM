import React, { useState, useEffect } from 'react';
import BrandLogo from '../common/BrandLogo';
import * as SidebarModule from '../../config/sidebarConfig';
import { 
  LogOut, Bell, Menu, X, ChevronRight, PanelLeftClose, PanelLeftOpen,
  LayoutDashboard, Box, Repeat, Ticket, Wrench, Package, FileText, Users, Database, ShieldCheck
} from 'lucide-react';

interface MainLayoutProps {
  children: React.ReactNode;
  user: any;
  onLogout: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

// Built-in Notification Drawer Panel (Dark Industrial Theme)
function InternalNotificationDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-md">
      <div className="w-80 sm:w-96 bg-slate-900 h-full shadow-2xl flex flex-col justify-between border-l border-slate-800 animate-fadeIn text-white">
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-amber-400" />
            <h3 className="font-bold text-white text-sm">System Notifications</h3>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 flex-1 overflow-y-auto space-y-3">
          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-1">
            <div className="flex items-center justify-between text-[11px] font-bold text-amber-400">
              <span>Asset Allocation</span>
              <span>Just now</span>
            </div>
            <p className="text-xs text-slate-300">Your recent request has been processed and synced with inventory.</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-400">
              <span>System Theme Update</span>
              <span>2h ago</span>
            </div>
            <p className="text-xs text-slate-400">Phase 16 Dark Industrial Workspace UI active.</p>
          </div>
        </div>

        <div className="p-4 border-t border-slate-800 bg-slate-950 text-center">
          <button onClick={onClose} className="text-xs font-bold text-amber-400 hover:underline">
            Close Panel
          </button>
        </div>
      </div>
    </div>
  );
}

export default function MainLayout({ children, user, onLogout, activeTab, setActiveTab }: MainLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  // Persistent Desktop Sidebar Collapsed State
  const [collapsed, setCollapsed] = useState<boolean>(() => {
    return localStorage.getItem('mirams_sidebar_collapsed') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('mirams_sidebar_collapsed', String(collapsed));
  }, [collapsed]);

  const userRole = user?.roles?.[0]?.name || user?.roles?.[0] || 'Super Admin';

  const getSidebarItems = (): any[] => {
    const mod = SidebarModule as any;
    if (typeof mod.getSidebarConfigForRole === 'function') {
      return mod.getSidebarConfigForRole(userRole);
    }
    if (typeof mod.getSidebarForRole === 'function') {
      return mod.getSidebarForRole(userRole);
    }
    if (mod.sidebarConfig && Array.isArray(mod.sidebarConfig[userRole])) {
      return mod.sidebarConfig[userRole];
    }
    return [
      { id: '1', label: 'Dashboard', tabKey: 'dashboard' },
      { id: '2', label: 'Asset Inventory', tabKey: 'assets' },
      { id: '3', label: 'Borrow Requests', tabKey: 'borrowing' },
      { id: '4', label: 'IT Support Tickets', tabKey: 'ticketing' },
      { id: '5', label: 'Maintenance', tabKey: 'maintenance' },
      { id: '6', label: 'Office Supplies', tabKey: 'supplies' },
      { id: '7', label: 'Reports & Analytics', tabKey: 'reports' },
      { id: '8', label: 'Users & Roles', tabKey: 'users' },
      { id: '9', label: 'Master Data', tabKey: 'departments' },
    ];
  };

  const sidebarItems = getSidebarItems();

  // Helper Function for Rendered Lucide Icons per Navigation Bar Tab
  const renderNavIcon = (tabKey: string) => {
    switch (tabKey) {
      case 'dashboard': return <LayoutDashboard className="w-4 h-4 shrink-0" />;
      case 'assets': return <Box className="w-4 h-4 shrink-0" />;
      case 'borrowing': return <Repeat className="w-4 h-4 shrink-0" />;
      case 'ticketing': return <Ticket className="w-4 h-4 shrink-0" />;
      case 'maintenance': return <Wrench className="w-4 h-4 shrink-0" />;
      case 'supplies': return <Package className="w-4 h-4 shrink-0" />;
      case 'reports': return <FileText className="w-4 h-4 shrink-0" />;
      case 'users': return <Users className="w-4 h-4 shrink-0" />;
      case 'departments': return <Database className="w-4 h-4 shrink-0" />;
      default: return <LayoutDashboard className="w-4 h-4 shrink-0" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col font-sans text-slate-100 max-w-full overflow-x-hidden">
      
      {/* Mobile Top Navbar Header */}
      <header className="lg:hidden bg-slate-950 text-white p-4 flex items-center justify-between border-b border-slate-800 sticky top-0 z-40">
        <BrandLogo imgClassName="h-7 w-auto" />
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-lg bg-slate-900 text-slate-300">
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      <div className="flex flex-1 relative max-w-full overflow-x-hidden">
        
        {/* Mobile Sidebar Overlay Backdrop */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-slate-950/80 z-40 lg:hidden backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Desktop & Mobile Responsive Collapsible Sidebar */}
        <aside className={`
          fixed inset-y-0 left-0 z-50 bg-slate-950 text-slate-300 flex flex-col justify-between border-r border-slate-800/80 transition-all duration-300 lg:static lg:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          ${collapsed ? 'lg:w-20' : 'lg:w-64'}
        `}>
          <div className="flex-1 flex flex-col min-h-0">
            
            {/* 1. Sidebar Brand Header with Collapse Toggle */}
            <div className={`p-4 border-b border-slate-800/80 flex items-center ${collapsed ? 'lg:justify-center' : 'justify-between'}`}>
              {!collapsed ? (
                <BrandLogo imgClassName="h-7 w-auto" />
              ) : (
                <div className="hidden lg:flex items-center justify-center w-8 h-8 rounded-xl bg-slate-900 border border-amber-500/30 shadow-md" title="MIRAMS Enterprise">
                  <img src="/logo.png" alt="MIRAMS" className="h-5 w-auto object-contain" />
                </div>
              )}

              {/* Desktop Toggle Button */}
              <button
                onClick={() => setCollapsed(!collapsed)}
                className="hidden lg:flex p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-amber-400 hover:border-amber-500/30 transition shrink-0"
                title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
              >
                {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
              </button>
            </div>

            {/* 2. Authenticated User Badge (Expanded Text vs Collapsed Shield Icon) */}
            {!collapsed ? (
              <div className="p-3.5 mx-3 mt-3 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-inner">
                <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Logged In As</p>
                <p className="text-xs font-bold text-white truncate">{user?.name || 'System Administrator'}</p>
                <span className="inline-block px-2 py-0.5 mt-1 rounded-md bg-amber-500/10 text-amber-400 text-[10px] font-extrabold border border-amber-500/20">
                  {userRole}
                </span>
              </div>
            ) : (
              <div className="hidden lg:flex my-3 justify-center" title={`${user?.name || 'System Administrator'} (${userRole})`}>
                <div className="w-9 h-9 rounded-xl bg-slate-900 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-md">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                </div>
              </div>
            )}

            {/* 3. Dynamic Role Navigation Links (Real Lucide Icons for Collapsed & Expanded States) */}
            <nav className="p-3 space-y-1.5 overflow-y-auto max-h-[calc(100vh-250px)] custom-sidebar-scroll">
              {sidebarItems.map((item: any) => {
                const isActive = activeTab === item.tabKey;
                return (
                  <button
                    key={item.id || item.tabKey}
                    onClick={() => {
                      setActiveTab(item.tabKey);
                      setSidebarOpen(false);
                    }}
                    title={collapsed ? item.label : undefined}
                    className={`
                      w-full flex items-center ${collapsed ? 'lg:justify-center px-0' : 'justify-between px-3'} py-2.5 rounded-xl text-xs font-bold transition group
                      ${isActive ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 shadow-lg shadow-orange-500/20 font-black' : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'}
                    `}
                  >
                    <div className="flex items-center gap-3">
                      <span className={isActive ? 'text-slate-950' : 'text-amber-400/80 group-hover:text-amber-400'}>
                        {renderNavIcon(item.tabKey)}
                      </span>
                      {!collapsed && <span>{item.label}</span>}
                    </div>
                    {!collapsed && isActive && <ChevronRight className="w-3.5 h-3.5 text-slate-950" />}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Logout Action Footer */}
          <div className="p-3 border-t border-slate-800/80">
            <button
              onClick={onLogout}
              title={collapsed ? "Sign Out Workspace" : undefined}
              className={`w-full ${collapsed ? 'lg:justify-center px-0' : 'px-3.5'} py-2.5 rounded-xl bg-slate-900 hover:bg-red-500/10 text-slate-400 hover:text-red-400 font-bold text-xs transition flex items-center gap-2 border border-slate-800 hover:border-red-500/20`}
            >
              <LogOut className="w-4 h-4 shrink-0" />
              {!collapsed && <span>Sign Out Workspace</span>}
            </button>
          </div>
        </aside>

        {/* Main Content Workspace Container */}
        <main className="flex-1 flex flex-col min-w-0 bg-slate-950 max-w-full overflow-x-hidden">
          
          {/* Top Bar Header */}
          <header className="bg-slate-900/90 border-b border-slate-800/80 px-4 sm:px-6 py-3.5 flex items-center justify-between sticky top-0 z-30 backdrop-blur-md">
            <div className="flex items-center gap-3 min-w-0">
              <h1 className="text-base sm:text-lg font-black text-white capitalize tracking-wide truncate">
                {activeTab === 'dashboard' ? 'Dashboard Workspace' : activeTab.replace('-', ' ')}
              </h1>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="p-2 sm:p-2.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-amber-500/40 text-slate-300 hover:text-amber-400 relative transition shadow-md"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              </button>
            </div>
          </header>

          {/* Dynamic Module Workspace */}
          <div className="p-3 sm:p-5 flex-1 bg-slate-950 max-w-full overflow-x-hidden">
            {children}
          </div>

        </main>

        <InternalNotificationDrawer isOpen={notifOpen} onClose={() => setNotifOpen(false)} />

      </div>
    </div>
  );
}