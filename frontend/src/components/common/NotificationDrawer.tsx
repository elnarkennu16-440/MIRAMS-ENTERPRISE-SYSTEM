import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import { Bell, Check, X, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function NotificationDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [notifications, setNotifications] = useState<any[]>([]);

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/notifications');
      setNotifications(res.data.unread || []);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    if (isOpen) fetchNotifications();
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex justify-end">
      <div className="bg-white max-w-sm w-full h-full shadow-2xl border-l border-slate-200 flex flex-col justify-between">
        <div className="p-4 bg-slate-900 text-white flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-blue-400" />
            <h3 className="font-bold text-base">In-App Notifications</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 flex-1 overflow-y-auto space-y-3 divide-y divide-slate-100">
          {notifications.length === 0 ? (
            <div className="p-8 text-center text-slate-400">
              <CheckCircle2 className="w-8 h-8 mx-auto mb-2 opacity-50 text-emerald-500" />
              <p className="text-xs font-semibold text-slate-600">All caught up!</p>
              <p className="text-[11px] text-slate-400 mt-1">No unread notifications at the moment.</p>
            </div>
          ) : (
            notifications.map((n) => (
              <div key={n.id} className="pt-3 first:pt-0">
                <p className="text-xs font-bold text-slate-800">{n.data?.title || 'System Alert'}</p>
                <p className="text-xs text-slate-500 mt-0.5">{n.data?.message || 'New action required.'}</p>
                <span className="text-[10px] text-slate-400 font-mono mt-1 block">
                  {new Date(n.created_at).toLocaleTimeString()}
                </span>
              </div>
            ))
          )}
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-200">
          <button
            onClick={onClose}
            className="w-full py-2 bg-blue-600 text-white font-bold text-xs rounded-xl shadow hover:bg-blue-700 transition"
          >
            Close Notifications
          </button>
        </div>
      </div>
    </div>
  );
}