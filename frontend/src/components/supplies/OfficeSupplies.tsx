import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import { ShoppingBag, Plus, CheckCircle2, XCircle, PackageCheck, X } from 'lucide-react';

export default function OfficeSupplies() {
  const [requests, setRequests] = useState<any[]>([]);
  const [supplies, setSupplies] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [modalOpen, setModalOpen] = useState<boolean>(false);

  // Form Input States
  const [selectedSupply, setSelectedSupply] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [purpose, setPurpose] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await api.get('/office-supplies');
      setRequests(res.data.requests);
      setSupplies(res.data.supplies);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/office-supplies', {
        office_supply_id: selectedSupply,
        quantity,
        purpose,
      });

      setModalOpen(false);
      setSelectedSupply('');
      setQuantity(1);
      setPurpose('');
      fetchData();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Error submitting requisition.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateStatus = async (id: number, status: string) => {
    try {
      await api.patch(`/office-supplies/${id}/status`, { status });
      fetchData();
    } catch (e: any) {
      alert(e.response?.data?.message || 'Action failed.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Office Supplies & Consumables Requisition</h2>
          <p className="text-sm text-slate-500">Request mice, ID badges, stationery, and office equipment.</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center space-x-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md transition"
        >
          <Plus className="w-4 h-4" />
          <span>Request Office Supplies</span>
        </button>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-slate-500">Loading supply requisitions...</div>
        ) : requests.length === 0 ? (
          <div className="p-12 text-center text-slate-400">
            <ShoppingBag className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p className="font-semibold text-slate-600">No supply requests found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase">
                  <th className="p-4">Req Code</th>
                  <th className="p-4">Requested Item</th>
                  <th className="p-4">Qty</th>
                  <th className="p-4">Requester</th>
                  <th className="p-4">Purpose</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {requests.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50 transition">
                    <td className="p-4 font-mono font-bold text-blue-600">{r.request_code}</td>
                    <td className="p-4 font-semibold text-slate-800">{r.supply?.item_name}</td>
                    <td className="p-4 font-mono font-bold text-slate-700">{r.quantity} {r.supply?.unit}</td>
                    <td className="p-4 text-slate-600">{r.user?.name || 'Employee'}</td>
                    <td className="p-4 text-slate-500 max-w-xs truncate">{r.purpose}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                        r.status === 'Released by Warehouse' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                        r.status === 'Approved by Manager' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                        r.status === 'Rejected' ? 'bg-red-50 text-red-700 border-red-200' :
                        'bg-amber-50 text-amber-700 border-amber-200'
                      }`}>
                        {r.status}
                      </span>
                    </td>
                    <td className="p-4">
                      {r.status === 'Pending Manager Approval' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleUpdateStatus(r.id, 'Approved by Manager')}
                            className="p-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg transition"
                            title="Approve Request"
                          >
                            <CheckCircle2 className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(r.id, 'Rejected')}
                            className="p-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition"
                            title="Reject"
                          >
                            <XCircle className="w-5 h-5" />
                          </button>
                        </div>
                      )}
                      {r.status === 'Approved by Manager' && (
                        <button
                          onClick={() => handleUpdateStatus(r.id, 'Released by Warehouse')}
                          className="px-3 py-1 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 text-xs font-bold rounded-lg transition flex items-center gap-1"
                        >
                          <PackageCheck className="w-4 h-4" /> Release Stock
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal Requisition Form */}
      {modalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
            <div className="p-6 bg-slate-900 text-white flex justify-between items-center">
              <h3 className="font-bold text-lg">Request Office Supplies</h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Select Supply Item</label>
                <select
                  required
                  value={selectedSupply}
                  onChange={(e) => setSelectedSupply(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-xl bg-white outline-none text-sm"
                >
                  <option value="">-- Choose Item --</option>
                  {supplies.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.item_name} (In Stock: {s.stock_quantity} {s.unit})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Quantity Needed</label>
                <input
                  type="number"
                  min="1"
                  required
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-xl outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Purpose / Reason</label>
                <textarea
                  required
                  rows={3}
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  placeholder="State project or department need (min 10 chars)..."
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-xl outline-none text-sm"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 text-slate-600 font-semibold text-sm hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2 bg-blue-600 text-white font-semibold text-sm rounded-xl shadow hover:bg-blue-700"
                >
                  {submitting ? 'Submitting...' : 'Submit Requisition'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}