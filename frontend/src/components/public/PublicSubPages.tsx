import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, Cpu, Zap, Lock, Layers, Users, Server, ArrowRight, 
  Mail, Phone, MapPin, CheckCircle2, Clock, Wrench, Package, FileText,
  Activity, Database, Shield
} from 'lucide-react';

interface SubPageProps {
  onGoToLogin: () => void;
}

/* ==========================================
   1. ABOUT MIRAMS SUB-PAGE (3D ENTRANCE REVEAL & GLASSMORPHIC PARALLAX)
   ========================================== */
export function AboutPage({ onGoToLogin }: SubPageProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const bgTransformY = scrollY * 0.22;

  return (
    <div className="max-w-7xl mx-auto pb-20 text-slate-100 animate-fadeIn">
      
      {/* SINGLE UNIFIED CANVAS WRAPPER CONTAINING CONTINUOUS BACKGROUND IMAGE */}
      <div className="relative rounded-3xl overflow-hidden p-3 sm:p-6 bg-slate-950/30 border border-slate-800/60 shadow-2xl">
        
        {/* HIGH-VISIBILITY CONTINUOUS BACKGROUND IMAGE CANVAS */}
        <div 
          className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
          style={{ 
            transform: `translateY(${bgTransformY}px) scale(1.15)`,
            willChange: 'transform'
          }}
        >
          <img 
            src="/about-bg.jpg" 
            alt="MIRAMS Continuous Factory Background" 
            className="w-full h-full object-cover object-center opacity-65 brightness-90 contrast-110" 
          />
          <div className="absolute inset-0 bg-slate-950/25"></div>
        </div>

        {/* 3D REVEAL ENGINE: GLASSMORPHIC PANELS WITH STAGGERED 3D TILT */}
        <div className="relative z-10 space-y-8">
          
          {/* TOP CARD GLASS PANEL */}
          <div className="rounded-3xl bg-slate-950/40 border border-amber-500/50 p-8 md:p-12 shadow-2xl backdrop-blur-xl card-motion">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/85 border border-amber-500/50 text-amber-400 text-xs font-bold uppercase tracking-wider shadow-lg backdrop-blur-md">
                <Cpu className="w-4 h-4 text-amber-400 animate-pulse" /> Centralized Manufacturing Intelligence
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]">
                About MIRAMS Architecture
              </h1>
              <p className="text-sm md:text-base text-slate-100 leading-relaxed font-semibold drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                MIRAMS (Manufacturing Internal Request & Asset Management System) integrates equipment tracking, helpdesk servicing, inventory replenishment, and role-based operational compliance into a unified digital ecosystem.
              </p>
            </div>
          </div>

          {/* BOTTOM 2 GLASS CARDS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* CARD 01 GLASS PANEL */}
            <div className="rounded-3xl bg-slate-950/40 border border-slate-700/60 p-8 shadow-2xl backdrop-blur-xl card-motion space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-black text-lg shadow-md backdrop-blur-sm">
                01
              </div>
              <h3 className="text-xl font-extrabold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">Operational Centralization</h3>
              <p className="text-xs md:text-sm text-slate-100 leading-relaxed font-semibold drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                Eliminates fragmented paperwork and manual spreadsheets by consolidating internal departmental requests into an automated, traceable digital platform.
              </p>
            </div>

            {/* CARD 02 GLASS PANEL */}
            <div className="rounded-3xl bg-slate-950/40 border border-slate-700/60 p-8 shadow-2xl backdrop-blur-xl card-motion space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-black text-lg shadow-md backdrop-blur-sm">
                02
              </div>
              <h3 className="text-xl font-extrabold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">Enterprise Role-Based Access</h3>
              <p className="text-xs md:text-sm text-slate-100 leading-relaxed font-semibold drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                Delivers role-tailored dashboards and permissions for 8 distinct operational tiers — from shop floor employees to executive directors.
              </p>
            </div>

          </div>

          {/* EXPANDED ARCHITECTURE PILLARS (ADDITIONAL NARRATIVE) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            
            <div className="p-6 rounded-3xl bg-slate-950/50 border border-slate-800/80 backdrop-blur-xl space-y-3 card-motion">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Database className="w-5 h-5" />
              </div>
              <h4 className="text-base font-extrabold text-white">Relational Integrity</h4>
              <p className="text-xs text-slate-200 leading-relaxed font-medium">
                Structured foreign keys ensure non-volatile relationships between assets, borrow records, maintenance logs, and department tiers.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-950/50 border border-slate-800/80 backdrop-blur-xl space-y-3 card-motion">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Activity className="w-5 h-5" />
              </div>
              <h4 className="text-base font-extrabold text-white">Automated Audit Trails</h4>
              <p className="text-xs text-slate-200 leading-relaxed font-medium">
                Interceptors log user actions, status modifications, and approvals with timestamped IP addresses for regulatory compliance.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-950/50 border border-slate-800/80 backdrop-blur-xl space-y-3 card-motion">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Shield className="w-5 h-5" />
              </div>
              <h4 className="text-base font-extrabold text-white">Sanctum Token Gate</h4>
              <p className="text-xs text-slate-200 leading-relaxed font-medium">
                Restful endpoints are secured via bearer tokens preventing unauthorized cross-origin request forgery or parameter tampering.
              </p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

/* ==========================================
   2. CAPABILITIES SUB-PAGE
   ========================================== */
export function CapabilitiesPage({ onGoToLogin }: SubPageProps) {
  const [flippedCards, setFlippedCards] = useState<{ [key: number]: boolean }>({});

  const toggleFlip = (id: number) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const capabilities = [
    { id: 1, title: 'Asset Tracking & Lifecycle', icon: <Package className="w-6 h-6 text-amber-400" />, desc: 'Track hardware allocation, serial numbers, categories, and maintenance statuses in real-time across departments.', detail: 'Includes automated barcode indexing, condition logs, and complete audit trail history.' },
    { id: 2, title: 'IT Support & Ticketing', icon: <Wrench className="w-6 h-6 text-amber-400" />, desc: 'Streamline technical issues with automated priority assignment, technician routing, and resolution tracking.', detail: 'SLA priority queueing, ticket status updates, and automated IT staff dispatch.' },
    { id: 3, title: 'Equipment Maintenance', icon: <Clock className="w-6 h-6 text-amber-400" />, desc: 'Schedule preventive repairs, log service records, and minimize manufacturing line downtime.', detail: 'Prevents unexpected hardware failures via scheduled calibration logs.' },
    { id: 4, title: 'Office Supplies Requisition', icon: <Zap className="w-6 h-6 text-amber-400" />, desc: 'Supply requisition catalog with inventory threshold monitoring and manager approvals.', detail: 'Auto-depleting stock counts and multi-tier sign-off workflows.' },
    { id: 5, title: 'Reports & Analytics', icon: <FileText className="w-6 h-6 text-amber-400" />, desc: 'Live database metrics, audit logs, and instant PDF exports for executive governance.', detail: 'Exportable PDF audit summaries and operational KPI dashboards.' },
    { id: 6, title: 'RBAC Security Governance', icon: <ShieldCheck className="w-6 h-6 text-amber-400" />, desc: 'Spatie-powered granular permissions ensuring strict data isolation per department tier.', detail: 'Restricts elevated features strictly to authorized Super Admin & Manager roles.' },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-20 text-slate-100 animate-fadeIn">
      
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-black uppercase tracking-wider border border-amber-500/20">
          <Layers className="w-4 h-4" /> System Capabilities
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white">Enterprise Modules & Workflow Features</h1>
        <p className="text-xs sm:text-sm text-slate-400">Click any card below to flip and inspect deep technical specifications.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {capabilities.map((item) => {
          const isFlipped = !!flippedCards[item.id];
          return (
            <div 
              key={item.id} 
              onClick={() => toggleFlip(item.id)} 
              className="flip-card-perspective h-64 cursor-pointer group"
            >
              <div className={`flip-card-inner relative w-full h-full rounded-3xl transition-transform duration-700 ${isFlipped ? 'is-flipped' : ''}`}>
                
                {/* Front Face */}
                <div className="flip-card-front absolute inset-0 p-6 rounded-3xl bg-slate-900/90 border border-slate-800 flex flex-col justify-between shadow-xl group-hover:border-amber-500/40">
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
                      {item.icon}
                    </div>
                    <h3 className="text-lg font-extrabold text-white">{item.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="text-[11px] text-amber-400 font-bold flex items-center gap-1">
                    Click to flip details <ArrowRight className="w-3 h-3" />
                  </div>
                </div>

                {/* Back Face */}
                <div className="flip-card-back absolute inset-0 p-6 rounded-3xl bg-slate-950 border border-amber-500/40 flex flex-col justify-between shadow-2xl">
                  <div className="space-y-3">
                    <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/20">
                      Technical Spec
                    </span>
                    <h4 className="text-sm font-extrabold text-white">{item.title}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">{item.detail}</p>
                  </div>
                  <div className="text-[11px] text-slate-400 font-medium">
                    Click anywhere to return
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}

/* ==========================================
   3. CONTACT SUB-PAGE
   ========================================== */
export function ContactPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-20 text-slate-100 animate-fadeIn">
      
      <div className="text-center space-y-3 max-w-xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-black uppercase tracking-wider border border-amber-500/20">
          <Mail className="w-4 h-4" /> Corporate Reach
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white">Contact MIRAMS Administration</h1>
        <p className="text-xs sm:text-sm text-slate-400">Internal communication directory for enterprise asset inquiries and system support.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 text-center space-y-3 card-motion">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto">
            <MapPin className="w-6 h-6" />
          </div>
          <h3 className="text-base font-extrabold text-white">Physical Division</h3>
          <p className="text-xs text-slate-400 leading-relaxed">Industrial Zone 4, Philippines</p>
        </div>

        <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 text-center space-y-3 card-motion">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto">
            <Mail className="w-6 h-6" />
          </div>
          <h3 className="text-base font-extrabold text-white">Email Helpdesk</h3>
          <p className="text-xs text-slate-400 leading-relaxed">support@mirams.internal</p>
        </div>

        <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 text-center space-y-3 card-motion">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto">
            <Phone className="w-6 h-6" />
          </div>
          <h3 className="text-base font-extrabold text-white">Hotline Dispatch</h3>
          <p className="text-xs text-slate-400 leading-relaxed">+63 (054) 881-2026</p>
        </div>
      </div>

    </div>
  );
}