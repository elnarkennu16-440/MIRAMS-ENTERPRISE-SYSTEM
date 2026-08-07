import React from 'react';
import { ArrowRight, Box, Wrench, Ticket, Zap } from 'lucide-react';
import FlippingCard from '../common/FlippingCard';

interface HomePageProps {
  onGoToLogin: () => void;
  setCurrentView: (view: string) => void;
}

export default function HomePage({ onGoToLogin, setCurrentView }: HomePageProps) {
  return (
    <div className="bg-slate-950 text-white min-h-screen pt-20">
      
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-6 overflow-hidden border-b border-slate-800/80">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img 
            src="/hero-bg.jpg" 
            alt="MIRAMS Manufacturing Floor" 
            className="w-full h-full object-cover object-center opacity-85 contrast-105 brightness-95 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/30 to-slate-950"></div>
          <div className="absolute inset-0 bg-slate-950/20"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6 py-12 outline-none border-none">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-950/80 border border-amber-500/50 text-amber-400 text-xs font-semibold tracking-wide shadow-xl backdrop-blur-md outline-none">
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            Innovative Request & Asset Solutions for Manufacturing
          </div>

          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)] outline-none border-none select-none">
            Enterprise Operations & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 outline-none border-none">
              Internal Asset Management
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-slate-100 text-sm md:text-base leading-relaxed font-semibold drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] outline-none border-none">
            MIRAMS centralizes hardware tracking, IT helpdesk tickets, equipment maintenance, and department supply requisitions into one role-aware enterprise environment.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button 
              onClick={onGoToLogin}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-2xl shadow-orange-500/30 transition hover:scale-[1.02] active:scale-[0.98] outline-none border-none focus:outline-none"
            >
              Sign In To System <ArrowRight className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setCurrentView('features')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-slate-950/80 hover:bg-slate-900/90 text-slate-100 border border-white/30 font-bold text-xs uppercase tracking-widest backdrop-blur-md transition shadow-lg outline-none focus:outline-none"
            >
              Explore Capabilities
            </button>
          </div>

          <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto border-t border-white/20 mt-6 backdrop-blur-sm bg-slate-950/40 p-4 rounded-2xl">
            <div className="p-2">
              <h3 className="text-2xl font-black text-amber-400 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">100%</h3>
              <p className="text-[10px] text-slate-200 font-extrabold uppercase tracking-wider mt-1 drop-shadow">Paperless Workflow</p>
            </div>
            <div className="p-2">
              <h3 className="text-2xl font-black text-amber-400 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">8 Roles</h3>
              <p className="text-[10px] text-slate-200 font-extrabold uppercase tracking-wider mt-1 drop-shadow">Role-Based Access</p>
            </div>
            <div className="p-2">
              <h3 className="text-2xl font-black text-amber-400 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">Live</h3>
              <p className="text-[10px] text-slate-200 font-extrabold uppercase tracking-wider mt-1 drop-shadow">Real-Time Analytics</p>
            </div>
            <div className="p-2">
              <h3 className="text-2xl font-black text-amber-400 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">Enterprise</h3>
              <p className="text-[10px] text-slate-200 font-extrabold uppercase tracking-wider mt-1 drop-shadow">Audit Security</p>
            </div>
          </div>
        </div>
      </section>

      {/* CORE CAPABILITIES GRID WITH SEQUENTIAL 3D FLIPPING CARDS */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-500">System Modules</span>
          <h2 className="text-3xl font-extrabold text-white">Integrated Manufacturing Capabilities</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1 - Delay 100ms */}
          <FlippingCard 
            delay={100}
            frontContent={
              <div className="p-8 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 h-full">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  <Box className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Asset Inventory & Lifecycle</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Track hardware allocation, serial numbers, categories, and maintenance statuses in real-time across departments.
                </p>
              </div>
            }
            backContent={
              <>
                <Box className="w-8 h-8 text-amber-400 mb-2" />
                <h4 className="text-sm font-bold text-white">SYSTEM PREVIEW GRID</h4>
                <p className="text-xs text-slate-300">Live Hardware Serial Tracking & Status Sync</p>
              </>
            }
          />

          {/* Card 2 - Delay 300ms */}
          <FlippingCard 
            delay={300}
            frontContent={
              <div className="p-8 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 h-full">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  <Ticket className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">IT Support & Ticketing</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Streamline technical issues with automated priority assignment, technician routing, and resolution tracking.
                </p>
              </div>
            }
            backContent={
              <>
                <Ticket className="w-8 h-8 text-amber-400 mb-2" />
                <h4 className="text-sm font-bold text-white">HELPDESK AUTOMATION</h4>
                <p className="text-xs text-slate-300">SLA Priority Queue & Dynamic Technician Routing</p>
              </>
            }
          />

          {/* Card 3 - Delay 500ms */}
          <FlippingCard 
            delay={500}
            frontContent={
              <div className="p-8 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 h-full">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  <Wrench className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Equipment Maintenance</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Schedule preventive repairs, log service records, and minimize manufacturing line downtime.
                </p>
              </div>
            }
            backContent={
              <>
                <Wrench className="w-8 h-8 text-amber-400 mb-2" />
                <h4 className="text-sm font-bold text-white">FACILITY MONITORING</h4>
                <p className="text-xs text-slate-300">Preventive Servicing & Real-Time Downtime Logs</p>
              </>
            }
          />

        </div>
      </section>

    </div>
  );
}