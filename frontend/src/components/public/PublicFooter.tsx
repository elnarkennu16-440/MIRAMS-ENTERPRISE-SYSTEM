import React from 'react';
import { Lock, Mail, Phone, MapPin, ExternalLink, ArrowUp, Activity } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';

interface PublicFooterProps {
  setCurrentView: (view: string) => void;
  onGoToLogin: () => void;
}

export default function PublicFooter({ setCurrentView, onGoToLogin }: PublicFooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 pt-16 pb-12 px-6 relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800/60">
        
        {/* Brand Summary */}
        <div className="space-y-4">
          <BrandLogo imgClassName="h-8 w-auto" />
          <p className="text-xs text-slate-400 leading-relaxed border-none outline-none">
            Manufacturing Internal Request & Asset Management System. An integrated enterprise platform streamlining hardware, maintenance, and facility support.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-4">Corporate Links</h4>
          <ul className="space-y-2.5 text-xs">
            <li><button onClick={() => setCurrentView('home')} className="hover:text-white transition outline-none border-none focus:outline-none">Home Workspace</button></li>
            <li><button onClick={() => setCurrentView('about')} className="hover:text-white transition outline-none border-none focus:outline-none">About MIRAMS Architecture</button></li>
            <li><button onClick={() => setCurrentView('features')} className="hover:text-white transition outline-none border-none focus:outline-none">System Capabilities</button></li>
            <li><button onClick={() => setCurrentView('contact')} className="hover:text-white transition outline-none border-none focus:outline-none">Global Contact</button></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-4">Manufacturing Hub</h4>
          <ul className="space-y-2.5 text-xs text-slate-400">
            <li className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-amber-500" /> Electronics Division, Industrial Zone</li>
            <li className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-amber-500" /> support@mirams.internal</li>
            <li className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-amber-500" /> +63 (054) 881-2026</li>
          </ul>
        </div>

        {/* Restricted Gateway */}
        <div>
          <h4 className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-4">Authorized Access</h4>
          <p className="text-xs text-slate-400 mb-4">Internal access requires authenticated company credentials.</p>
          <button 
            onClick={onGoToLogin}
            className="w-full py-2.5 rounded-xl border border-amber-500/40 text-amber-400 hover:bg-amber-500/10 font-semibold text-xs transition flex items-center justify-center gap-2 outline-none focus:outline-none"
          >
            <Lock className="w-3.5 h-3.5" /> Portal Gateway <ExternalLink className="w-3 h-3" />
          </button>
        </div>

      </div>

      <div className="max-w-7xl mx-auto pt-6 flex flex-col md:flex-row items-center justify-between text-[11px] text-slate-500 gap-4">
        <p>© 2026 MIRAMS Manufacturing Enterprise. All rights reserved.</p>
        
        <div className="flex items-center gap-4">
          <span>Phase 20 UI/UX Master Framework</span>
          <button 
            onClick={scrollToTop}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-amber-400 transition border border-slate-800 flex items-center gap-1"
            title="Back to Top"
          >
            <ArrowUp className="w-3.5 h-3.5" /> Top
          </button>
        </div>
      </div>
    </footer>
  );
}