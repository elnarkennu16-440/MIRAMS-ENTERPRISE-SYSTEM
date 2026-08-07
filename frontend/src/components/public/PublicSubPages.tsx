import React from 'react';
import { CheckCircle2, MapPin, Mail, Phone, Building2, Cpu, ShieldCheck } from 'lucide-react';
import FlippingCard from '../common/FlippingCard';

export function AboutPage({ onGoToLogin }: { onGoToLogin: () => void }) {
  return (
    <div className="space-y-12 py-8">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-amber-500 border-none outline-none select-none">
          Architecture Overview
        </span>
        <h1 className="text-4xl font-black text-white border-none outline-none select-none">
          Centralized Manufacturing Intelligence
        </h1>
        <p className="text-slate-400 text-sm leading-relaxed border-none outline-none">
          MIRAMS (Manufacturing Internal Request & Asset Management System) connects hardware inventory, helpdesk ticketing, facility maintenance, and office requisitions into a unified, role-aware operational hub.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        
        <FlippingCard 
          delay={100}
          frontContent={
            <div className="p-8 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3 h-full">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400 font-bold">01</div>
              <h3 className="text-xl font-bold text-white">Operational Centralization</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Eliminates fragmented paperwork and manual spreadsheets by consolidating internal departmental requests into an automated, trackable digital platform.
              </p>
            </div>
          }
          backContent={
            <>
              <Building2 className="w-8 h-8 text-amber-400 mb-2" />
              <h4 className="text-sm font-bold text-white">CENTRAL HUB CORE</h4>
              <p className="text-xs text-slate-300">Automated departmental requisitions & digital workflows</p>
            </>
          }
        />

        <FlippingCard 
          delay={300}
          frontContent={
            <div className="p-8 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3 h-full">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400 font-bold">02</div>
              <h3 className="text-xl font-bold text-white">Enterprise Role-Based Access</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Delivers role-tailored dashboards and permissions for 8 distinct operational tiers—from shop floor employees to executive directors.
              </p>
            </div>
          }
          backContent={
            <>
              <ShieldCheck className="w-8 h-8 text-amber-400 mb-2" />
              <h4 className="text-sm font-bold text-white">8 OPERATIONAL TIERS</h4>
              <p className="text-xs text-slate-300">Granular role-based security & audit permissions</p>
            </>
          }
        />

      </div>
    </div>
  );
}

export function CapabilitiesPage({ onGoToLogin }: { onGoToLogin: () => void }) {
  const capabilities = [
    { title: "Asset Inventory", desc: "Real-time tracking of hardware specs, status, and department allocation.", tag: "LIVE TRACKING" },
    { title: "Borrow Requests", desc: "Structured check-out/check-in system with managerial sign-offs.", tag: "SIGN-OFF LOGIC" },
    { title: "IT Helpdesk", desc: "SLA-driven ticket resolution with automated priority assignment.", tag: "SLA AUTOMATION" },
    { title: "Maintenance", desc: "Preventive maintenance logs and breakdown repair tracking.", tag: "REPAIR LOGS" },
    { title: "Office Supplies", desc: "Supply requisition catalog with inventory threshold monitoring.", tag: "CATALOG CONTROL" },
    { title: "Reports & Analytics", desc: "Live database metrics, audit logs, and instant PDF exports.", tag: "EXPORTS & AUDIT" }
  ];

  return (
    <div className="space-y-12 py-8 max-w-5xl mx-auto">
      <div className="text-center space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-amber-500 border-none outline-none select-none">
          System Capabilities
        </span>
        <h1 className="text-4xl font-black text-white border-none outline-none select-none">
          Enterprise Modules & Workflow Features
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {capabilities.map((cap, i) => (
          <FlippingCard 
            key={i}
            delay={i * 120} // Sequential Staggered Delay (120ms each)
            frontContent={
              <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3 h-full">
                <CheckCircle2 className="w-6 h-6 text-amber-400" />
                <h3 className="text-base font-bold text-white">{cap.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{cap.desc}</p>
              </div>
            }
            backContent={
              <>
                <Cpu className="w-7 h-7 text-amber-400 mb-1" />
                <h4 className="text-xs font-extrabold text-amber-400 uppercase tracking-widest">{cap.tag}</h4>
                <p className="text-[11px] text-slate-300 mt-1">{cap.title} synchronized with core database</p>
              </>
            }
          />
        ))}
      </div>
    </div>
  );
}

export function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-10 py-8">
      <div className="text-center space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-amber-500 border-none outline-none select-none">
          Corporate Reach
        </span>
        <h1 className="text-4xl font-black text-white border-none outline-none select-none">
          Contact MIRAMS Administration
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FlippingCard 
          delay={100}
          frontContent={
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 text-center space-y-3 h-full flex flex-col items-center justify-center">
              <MapPin className="w-8 h-8 text-amber-400 mx-auto" />
              <h3 className="text-sm font-bold text-white">Manufacturing Hub</h3>
              <p className="text-xs text-slate-400">Electronics Division, Industrial Zone 4</p>
            </div>
          }
          backContent={
            <>
              <MapPin className="w-7 h-7 text-amber-400 mb-1" />
              <h4 className="text-xs font-bold text-white">PHYSICAL DIVISION</h4>
              <p className="text-[11px] text-slate-300">Industrial Zone 4, Philippines</p>
            </>
          }
        />

        <FlippingCard 
          delay={250}
          frontContent={
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 text-center space-y-3 h-full flex flex-col items-center justify-center">
              <Mail className="w-8 h-8 text-amber-400 mx-auto" />
              <h3 className="text-sm font-bold text-white">System Support</h3>
              <p className="text-xs text-slate-400">support@mirams.internal</p>
            </div>
          }
          backContent={
            <>
              <Mail className="w-7 h-7 text-amber-400 mb-1" />
              <h4 className="text-xs font-bold text-white">EMAIL HELPDESK</h4>
              <p className="text-[11px] text-slate-300">24/7 Automated Ticket Ingestion</p>
            </>
          }
        />

        <FlippingCard 
          delay={400}
          frontContent={
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 text-center space-y-3 h-full flex flex-col items-center justify-center">
              <Phone className="w-8 h-8 text-amber-400 mx-auto" />
              <h3 className="text-sm font-bold text-white">Direct Line</h3>
              <p className="text-xs text-slate-400">+63 (054) 881-2026</p>
            </div>
          }
          backContent={
            <>
              <Phone className="w-7 h-7 text-amber-400 mb-1" />
              <h4 className="text-xs font-bold text-white">HOTLINE DISPATCH</h4>
              <p className="text-[11px] text-slate-300">Emergency Maintenance Line</p>
            </>
          }
        />
      </div>
    </div>
  );
}