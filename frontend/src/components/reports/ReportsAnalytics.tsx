import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import { Breadcrumbs } from '../common/UIComponents';
import { BarChart3, Download, Calendar, Filter, Box, Repeat, Ticket } from 'lucide-react';

export default function ReportsAnalytics() {
  const [reports, setReports] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchReports = async () => {
    try {
      setLoading(true);
      const res = await api.get('/reports');
      setReports(res.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleDownloadPdf = async () => {
    try {
      const response = await api.get('/reports/export-pdf', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'MIRAMS_Report.pdf');
      document.body.appendChild(link);
      link.click();
    } catch (e) {
      alert('Failed to generate PDF report.');
    }
  };

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Reports & Analytics', active: true }]} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Reports & Operational Analytics</h2>
          <p className="text-sm text-slate-500">Generate, audit, and export company asset usage and request metrics.</p>
        </div>
        
        <button
          onClick={handleDownloadPdf}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md transition"
        >
          <Download className="w-4 h-4" />
          <span>Export Summary PDF</span>
        </button>
      </div>

      {/* Summary Analytics Cards */}
      {loading ? (
        <div className="p-8 text-center text-slate-500 bg-white rounded-2xl border">Loading analytics dataset...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">Total Inventory</p>
              <h3 className="text-2xl font-extrabold text-slate-800 mt-1">{reports?.asset_stats?.total || 0}</h3>
              <p className="text-xs text-emerald-600 font-semibold mt-1">
                {reports?.asset_stats?.available || 0} Assets Available
              </p>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
              <Box className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">Active Borrows</p>
              <h3 className="text-2xl font-extrabold text-slate-800 mt-1">{reports?.asset_stats?.borrowed || 0}</h3>
              <p className="text-xs text-amber-600 font-semibold mt-1">Checked Out</p>
            </div>
            <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl">
              <Repeat className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">Open IT Tickets</p>
              <h3 className="text-2xl font-extrabold text-slate-800 mt-1">{reports?.ticket_stats?.open || 0}</h3>
              <p className="text-xs text-blue-600 font-semibold mt-1">Pending Support</p>
            </div>
            <div className="p-3 bg-red-50 text-red-600 rounded-2xl">
              <Ticket className="w-6 h-6" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}