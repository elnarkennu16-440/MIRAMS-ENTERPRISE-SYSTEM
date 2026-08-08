import React, { useEffect, useState } from 'react';
import { 
  ArrowRight, ShieldCheck, Cpu, BarChart3, Wrench, Package, ArrowUpRight, 
  Layers, Lock, Sparkles, CheckCircle2, Factory, Server, Zap
} from 'lucide-react';

interface HomePageProps {
  onGoToLogin: () => void;
  setCurrentView: (view: 'home' | 'about' | 'features' | 'contact' | 'login' | 'register') => void;
}

export default function HomePage({ onGoToLogin, setCurrentView }: HomePageProps) {
  // Phase 18.2 & 18.3 - Parallax background scroll tracking
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Parallax Speed Modifier for unified page depth
  const backgroundYOffset = scrollY * 0.32;

  return (
    <div className="relative min-h-screen text-slate-100 font-sans overflow-hidden">
      
      {/* ==========================================
          UNIFIED PARALLAX CONTAINER (HERO + SYSTEM MODULES)
          ========================================== */}
      <div className="relative border-b border-slate-800/80 pb-20">
        
        {/* SHARED FULL-PAGE PARALLAX BACKGROUND (VISIBLE THROUGH MODULES, STOPPING BEFORE FOOTER) */}
        <div 
          className="absolute inset-0 z-0 pointer-events-none transition-transform ease-out duration-75"
          style={{
            transform: `translateY(${backgroundYOffset}px) scale(1.25)`,
            willChange: 'transform'
          }}
        >
          {/* Vivid 85% opacity manufacturing floor background */}
          <img 
            src="/hero-bg.jpg" 
            alt="MIRAMS Manufacturing Floor" 
            className="w-full h-full object-cover object-center opacity-50 brightness-80 contrast-110" 
          />
          {/* Subtle gradient overlay ensuring text readability across the entire page */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-slate-950/40 to-slate-950/95"></div>
        </div>

        {/* 1. HERO FOREGROUND CONTENT */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-16 text-center space-y-8">
          
          {/* Top Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-950/90 border border-amber-500/50 text-amber-400 text-xs font-bold uppercase tracking-wider shadow-2xl backdrop-blur-md animate-fadeIn">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            Innovative Request & Asset Solutions for Manufacturing
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight leading-tight max-w-5xl mx-auto drop-shadow-2xl">
            Enterprise Operations & <br className="hidden sm:inline" />
            <span className="text-amber-500">Internal Asset Management</span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-slate-100 max-w-3xl mx-auto leading-relaxed font-semibold drop-shadow-lg">
            MIRAMS centralizes hardware tracking, IT helpdesk tickets, equipment maintenance, and department supply requisitions into one role-aware enterprise environment.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={onGoToLogin}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-black text-xs uppercase tracking-widest transition-all duration-300 transform hover:-translate-y-0.5 shadow-2xl shadow-orange-500/40 flex items-center justify-center gap-2"
            >
              SIGN IN TO SYSTEM <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentView('features')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-950/90 hover:bg-slate-900 border border-slate-700/80 text-white font-bold text-xs uppercase tracking-widest transition-all duration-300 backdrop-blur-md flex items-center justify-center gap-2"
            >
              EXPLORE CAPABILITIES
            </button>
          </div>

        </div>

        {/* 2. BOTTOM KPI CARDS STRIP */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 w-full pt-12 pb-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            
            <div className="p-5 rounded-2xl rounded-3xl p-8 shadow-2xl backdrop-blur-md shadow-2xl backdrop-blur-md card-motion">
              <h3 className="text-2xl sm:text-3xl font-black text-amber-400">100%</h3>
              <p className="text-[11px] text-slate-200 font-extrabold uppercase tracking-wider mt-1">PAPERLESS WORKFLOW</p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950/90 border border-slate-800/90 shadow-2xl backdrop-blur-md card-motion">
              <h3 className="text-2xl sm:text-3xl font-black text-amber-400">8 Roles</h3>
              <p className="text-[11px] text-slate-200 font-extrabold uppercase tracking-wider mt-1">ROLE-BASED ACCESS</p>
            </div>

            <div className="p-5 rounded-2xl rounded-3xl p-8 shadow-4xl backdrop-blur-md shadow-2xl backdrop-blur-md card-motion">
              <h3 className="text-2xl sm:text-3xl font-black text-amber-400">Live</h3>
              <p className="text-[11px] text-slate-200 font-extrabold uppercase tracking-wider mt-1">REAL-TIME ANALYTICS</p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950/90 border border-slate-800/90 shadow-2xl backdrop-blur-md card-motion">
              <h3 className="text-2xl sm:text-3xl font-black text-amber-400">Enterprise</h3>
              <p className="text-[11px] text-slate-200 font-extrabold uppercase tracking-wider mt-1">AUDIT SECURITY</p>
            </div>

          </div>
        </div>

        {/* 3. INTEGRATED MANUFACTURING CAPABILITIES (NOW INCLUDED IN PARALLAX BACKGROUND) */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 space-y-12">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-[11px] font-black uppercase tracking-widest text-amber-400 bg-slate-950/90 px-3.5 py-1.5 rounded-full border border-amber-500/30 shadow-lg backdrop-blur-md">
              SYSTEM MODULES
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white drop-shadow-lg">Integrated Manufacturing Capabilities</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="p-8 rounded-3xl bg-slate-950/85 border border-slate-800/90 shadow-2xl backdrop-blur-md space-y-4 card-motion group">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Package className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-white">Asset Inventory & Lifecycle</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Track hardware allocation, serial numbers, categories, and maintenance statuses in real-time across departments.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-slate-950/85 border border-slate-800/90 shadow-2xl backdrop-blur-md space-y-4 card-motion group">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Wrench className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-white">IT Support & Ticketing</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Streamline technical issues with automated priority assignment, technician routing, and resolution tracking.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-slate-950/85 border border-slate-800/90 shadow-2xl backdrop-blur-md space-y-4 card-motion group">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Factory className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-white">Equipment Maintenance</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Schedule preventive repairs, log service records, and minimize manufacturing line downtime.
              </p>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}