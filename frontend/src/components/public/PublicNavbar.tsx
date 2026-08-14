import React, { useState } from 'react';
import { Lock, Menu, X, Sparkles, ChevronRight } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';

interface PublicNavbarProps {
  currentView: string;
  setCurrentView: (view: 'home' | 'about' | 'features' | 'contact' | 'login' | 'register') => void;
  onGoToLogin: () => void;
}

export default function PublicNavbar({ currentView, setCurrentView, onGoToLogin }: PublicNavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About MIRAMS' },
    { id: 'features', label: 'Capabilities' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 px-4 sm:px-8 py-3.5 transition-all duration-300 shadow-2xl">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand Logo with Glow Hover */}
        <div 
          className="cursor-pointer group outline-none border-none flex items-center gap-2" 
          onClick={() => {
            setCurrentView('home');
            setMobileMenuOpen(false);
          }}
        >
          <BrandLogo imgClassName="h-9 w-auto transition-transform duration-300 group-hover:scale-105" /> 
        </div>

        {/* Desktop Navigation Links with Active Underline Pill */}
        <div className="hidden md:flex items-center gap-1 bg-slate-900/80 p-1.5 rounded-full border border-slate-800/80 shadow-inner">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id as any)}
                className={`relative px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 outline-none ${
                  isActive
                    ? 'text-slate-950 font-black bg-gradient-to-r from-amber-400 to-orange-500 shadow-md scale-105'
                    : 'text-slate-300 hover:text-amber-400 hover:bg-slate-800/60'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Employee Portal Gateway Button */}
        <div className="flex items-center gap-3">
          <button 
            onClick={onGoToLogin}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-orange-500/25 transition-all duration-300 hover:scale-105 active:scale-95 outline-none border-none"
          >
            <Lock className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Employee</span> Portal
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-amber-400"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Navigation Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden pt-4 pb-2 space-y-2 border-t border-slate-800/80 mt-3 animate-fadeIn">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentView(item.id as any);
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition ${
                currentView === item.id 
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' 
                  : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              <span>{item.label}</span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}