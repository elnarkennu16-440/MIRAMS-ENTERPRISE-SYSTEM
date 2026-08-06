import React from 'react';
import { X, CheckCircle2, Clock, Box, Wrench, ShieldCheck, User } from 'lucide-react';

interface TimelineStep {
  title: string;
  timestamp: string;
  actor: string;
  status: 'completed' | 'current' | 'upcoming';
  description?: string;
}

export default function ActivityTimelineModal({
  isOpen,
  onClose,
  recordCode,
  recordTitle,
  steps
}: {
  isOpen: boolean;
  onClose: () => void;
  recordCode: string;
  recordTitle: string;
  steps?: TimelineStep[];
}) {
  if (!isOpen) return null;

  const defaultSteps: TimelineStep[] = steps || [
    { title: 'Asset Registered in System', timestamp: '2026-08-01 09:00 AM', actor: 'System Admin', status: 'completed', description: 'Barcode SN-DELL-98231 generated.' },
    { title: 'Assigned to Department', timestamp: '2026-08-02 10:30 AM', actor: 'HR Manager', status: 'completed', description: 'Assigned to IT Department Workstation.' },
    { title: 'Requested for Borrowing', timestamp: '2026-08-04 01:15 PM', actor: 'Liam Santos', status: 'completed', description: 'Borrow purpose: Field testing.' },
    { title: 'Manager Approved', timestamp: '2026-08-04 02:00 PM', actor: 'Dept Manager', status: 'completed', description: 'Approved for 5 days.' },
    { title: 'Warehouse Released', timestamp: '2026-08-05 08:30 AM', actor: 'Warehouse Staff', status: 'current', description: 'Asset turned over to employee.' },
    { title: 'Item Return & Inspection', timestamp: 'Pending', actor: 'Warehouse Staff', status: 'upcoming', description: 'Awaiting return confirmation.' },
  ];

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-end p-0">
      <div className="bg-white max-w-md w-full h-full shadow-2xl border-l border-slate-200 flex flex-col justify-between">
        {/* Modal Header */}
        <div className="p-6 bg-slate-900 text-white flex justify-between items-center">
          <div>
            <span className="text-xs text-blue-400 font-mono font-bold uppercase">{recordCode}</span>
            <h3 className="font-bold text-lg">{recordTitle}</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Timeline Body */}
        <div className="p-6 flex-1 overflow-y-auto space-y-6">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Lifecycle & Activity History</h4>

          <div className="relative border-l-2 border-slate-200 ml-3 space-y-6">
            {defaultSteps.map((step, idx) => (
              <div key={idx} className="relative pl-6">
                {/* Dot Icon */}
                <div className={`absolute -left-[9px] top-0.5 w-4 h-4 rounded-full border-2 bg-white flex items-center justify-center ${
                  step.status === 'completed' ? 'border-emerald-500 bg-emerald-50 text-emerald-600' :
                  step.status === 'current' ? 'border-blue-600 bg-blue-600' :
                  'border-slate-300 bg-white'
                }`}>
                  {step.status === 'completed' && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
                </div>

                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  <div className="flex justify-between items-start">
                    <h5 className="font-bold text-slate-800 text-sm">{step.title}</h5>
                    <span className="text-[10px] font-mono text-slate-400">{step.timestamp}</span>
                  </div>
                  {step.description && (
                    <p className="text-xs text-slate-500 mt-1">{step.description}</p>
                  )}
                  <div className="flex items-center gap-1 mt-2 text-[11px] text-slate-600 font-semibold">
                    <User className="w-3 h-3 text-slate-400" />
                    <span>{step.actor}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 text-center">
          <button
            onClick={onClose}
            className="w-full py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs rounded-xl transition"
          >
            Close Timeline
          </button>
        </div>
      </div>
    </div>
  );
}