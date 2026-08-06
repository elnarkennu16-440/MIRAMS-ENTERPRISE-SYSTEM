import React from 'react';
import { ShieldAlert, FileQuestion, ArrowLeft } from 'lucide-react';

export function Forbidden403({ onBack }: { onBack: () => void }) {
  return (
    <div className="p-12 text-center max-w-md mx-auto">
      <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
        <ShieldAlert className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-bold text-slate-800">403 - Access Denied</h3>
      <p className="text-xs text-slate-500 mt-2 mb-6">
        You do not have permission to access this module based on your current role authorization.
      </p>
      <button
        onClick={onBack}
        className="px-4 py-2 bg-slate-800 text-white font-semibold text-xs rounded-xl shadow hover:bg-slate-900 transition inline-flex items-center gap-2"
      >
        <ArrowLeft className="w-4 h-4" /> Return to Dashboard
      </button>
    </div>
  );
}

export function NotFound404({ onBack }: { onBack: () => void }) {
  return (
    <div className="p-12 text-center max-w-md mx-auto">
      <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
        <FileQuestion className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-bold text-slate-800">404 - Page Not Found</h3>
      <p className="text-xs text-slate-500 mt-2 mb-6">
        The workspace module or record you are trying to view does not exist or has been moved.
      </p>
      <button
        onClick={onBack}
        className="px-4 py-2 bg-blue-600 text-white font-semibold text-xs rounded-xl shadow hover:bg-blue-700 transition inline-flex items-center gap-2"
      >
        <ArrowLeft className="w-4 h-4" /> Go to Dashboard
      </button>
    </div>
  );
}