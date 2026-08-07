import React from 'react';
import { Lock } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';

interface PublicNavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  onGoToLogin: () => void;
}

export default function PublicNavbar({ currentView, setCurrentView, onGoToLogin }: PublicNavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80 px-6 py-4 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          className="cursor-pointer group outline-none border-none" 
          onClick={() => setCurrentView('home')}
        >
          <BrandLogo imgClassName="h-9 w-auto" />
        </div>

        {/* Public Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <button 
            onClick={() => setCurrentView('home')} 
            className={`transition outline-none border-none focus:outline-none ${currentView === 'home' ? 'text-amber-400 font-bold' : 'hover:text-amber-400'}`}
          >
            Home
          </button>
          <button 
            onClick={() => setCurrentView('about')} 
            className={`transition outline-none border-none focus:outline-none ${currentView === 'about' ? 'text-amber-400 font-bold' : 'hover:text-amber-400'}`}
          >
            About MIRAMS
          </button>
          <button 
            onClick={() => setCurrentView('features')} 
            className={`transition outline-none border-none focus:outline-none ${currentView === 'features' ? 'text-amber-400 font-bold' : 'hover:text-amber-400'}`}
          >
            Capabilities
          </button>
          <button 
            onClick={() => setCurrentView('contact')} 
            className={`transition outline-none border-none focus:outline-none ${currentView === 'contact' ? 'text-amber-400 font-bold' : 'hover:text-amber-400'}`}
          >
            Contact
          </button>
        </div>

        {/* Employee Portal Gateway Button */}
        <div className="flex items-center gap-3">
          <button 
            onClick={onGoToLogin}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-orange-500/20 transition hover:scale-[1.02] active:scale-[0.98] outline-none border-none focus:outline-none"
          >
            <Lock className="w-3.5 h-3.5" /> Employee Portal
          </button>
        </div>

      </div>
    </nav>
  );
}