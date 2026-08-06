import React from 'react';
import { ChevronRight, Inbox, AlertTriangle, X } from 'lucide-react';

// 1. BREADCRUMBS
export function Breadcrumbs({ items }: { items: { label: string; active?: boolean }[] }) {
  return (
    <nav className="flex items-center gap-2 text-xs text-slate-500 mb-4 font-medium">
      <span>Dashboard</span>
      {items.map((item, idx) => (
        <React.Fragment key={idx}>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className={item.active ? 'text-blue-600 font-bold' : 'text-slate-600'}>
            {item.label}
          </span>
        </React.Fragment>
      ))}
    </nav>
  );
}

// 2. SKELETON TABLE LOADER
export function SkeletonTable({ rows = 4, cols = 5 }: { rows?: number; cols?: number }) {
  return (
    <div className="animate-pulse p-4 space-y-4">
      {Array.from({ length: rows }).map((_, rIdx) => (
        <div key={rIdx} className="flex gap-4 items-center border-b border-slate-100 pb-3">
          {Array.from({ length: cols }).map((_, cIdx) => (
            <div key={cIdx} className="h-4 bg-slate-200 rounded flex-1"></div>
          ))}
        </div>
      ))}
    </div>
  );
}

// 3. ENTERPRISE EMPTY STATE
export function EmptyState({ 
  title = "No data found", 
  message = "There are currently no records to display.", 
  actionLabel, 
  onAction 
}: { 
  title?: string; 
  message?: string; 
  actionLabel?: string; 
  onAction?: () => void;
}) {
  return (
    <div className="p-12 text-center max-w-sm mx-auto">
      <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
        <Inbox className="w-6 h-6" />
      </div>
      <h4 className="font-bold text-slate-800 text-base">{title}</h4>
      <p className="text-xs text-slate-500 mt-1 mb-4">{message}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow transition"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

// 4. CONFIRMATION DIALOG MODAL
export function ConfirmDialog({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = "Proceed",
  danger = false
}: {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmText?: string;
  danger?: boolean;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white max-w-sm w-full rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="p-6 text-center">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4 ${
            danger ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
          }`}>
            <AlertTriangle className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-800 text-lg">{title}</h3>
          <p className="text-xs text-slate-500 mt-2">{message}</p>
        </div>

        <div className="p-4 bg-slate-50 flex justify-end gap-2 border-t border-slate-100">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200 rounded-xl transition"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className={`px-4 py-2 text-xs font-semibold text-white rounded-xl shadow transition ${
              danger ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}