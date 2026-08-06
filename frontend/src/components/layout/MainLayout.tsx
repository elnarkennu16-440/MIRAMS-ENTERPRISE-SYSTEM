import React, { useState } from 'react';
import NotificationDrawer from '../common/NotificationDrawer';
import { getSidebarItemsForRole } from '../../config/sidebarConfig';
import { LogOut, Bell, Menu, X, ShieldCheck } from 'lucide-react';

interface MainLayoutProps {
  user: any;
  onLogout: () => void;
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function MainLayout({ user, onLogout, children, activeTab, setActiveTab }: MainLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  // Kunin ang user role at i-filter ang navigation items
  const userRole = user?.roles?.[0]?.name || user?.roles?.[0] || 'Employee';
  const navigationItems = getSidebarItemsForRole(userRole);

  return (
    <div className="app-container">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`sidebar-container ${sidebarOpen ? 'sidebar-visible' : 'sidebar-hidden'}`}>
        <div>
          {/* Header Brand */}
          <div className="sidebar-brand">
            <div className="flex items-center space-x-3">
              <div className="sidebar-logo">M</div>
              <span className="font-bold text-lg text-white tracking-wider">MIRAMS</span>
            </div>
            <button className="lg:hidden text-slate-400" onClick={() => setSidebarOpen(false)}>
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* User Badge Card */}
          <div className="user-badge-card">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Logged in as</p>
            <p className="text-sm font-bold text-white truncate">{user?.name || 'User'}</p>
            <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 text-xs font-medium bg-blue-500/20 text-blue-400 rounded-md border border-blue-500/30">
              <ShieldCheck className="w-3 h-3" />
              {userRole}
            </span>
          </div>

          {/* Dynamic Navigation Links per Role */}
          <nav className="px-3 space-y-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`nav-item-btn ${isActive ? 'nav-item-active' : 'nav-item-inactive'}`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer Logout */}
        <div className="p-4 border-t border-slate-800">
          <button
            onClick={onLogout}
            className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 transition"
          >
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="top-header">
          <div className="flex items-center space-x-4">
            <button className="lg:hidden text-slate-600" onClick={() => setSidebarOpen(true)}>
              <Menu className="w-6 h-6" />
            </button>
            <h2 className="text-lg font-bold text-slate-800 capitalize">
              {navigationItems.find(i => i.id === activeTab)?.name || 'Workspace'}
            </h2>
          </div>

          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setNotifOpen(true)}
              className="relative p-2 text-slate-500 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition"
              title="View In-App Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-600 rounded-full"></span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* In-App Notification Drawer */}
      <NotificationDrawer 
        isOpen={notifOpen} 
        onClose={() => setNotifOpen(false)} 
      />
    </div>
  );
}