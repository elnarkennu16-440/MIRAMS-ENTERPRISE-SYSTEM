import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import { Breadcrumbs } from '../common/UIComponents';
import { Building, Tag, Layers, MapPin, Plus, X } from 'lucide-react';

export default function MasterData() {
  const [activeSubTab, setActiveSubTab] = useState<'depts' | 'cats' | 'brands' | 'locs'>('depts');
  const [departments, setDepartments] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [brands, setBrands] = useState<any[]>([]);
  const [locations, setLocations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal Form States
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchMasterData = async () => {
    try {
      setLoading(true);
      const [deptRes, catRes, brandRes, locRes] = await Promise.all([
        api.get('/departments').catch(() => ({ data: [] })),
        api.get('/categories').catch(() => ({ data: [] })),
        api.get('/brands').catch(() => ({ data: [] })),
        api.get('/locations').catch(() => ({ data: [] })),
      ]);
      setDepartments(deptRes.data);
      setCategories(catRes.data);
      setBrands(brandRes.data);
      setLocations(locRes.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMasterData();
  }, []);

  const handleCreateMaster = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const endpoint = 
        activeSubTab === 'depts' ? '/departments' :
        activeSubTab === 'cats' ? '/categories' :
        activeSubTab === 'brands' ? '/brands' : '/locations';

      const payload = activeSubTab === 'depts' ? { name, code } : { name };

      await api.post(endpoint, payload);
      setModalOpen(false);
      setName('');
      setCode('');
      fetchMasterData();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Error saving master parameter.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Departments & Master Data', active: true }]} />

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Departments & Master Settings</h2>
          <p className="text-sm text-slate-500">Manage system-wide categories, organizational departments, brands, and storage locations.</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center space-x-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md transition"
        >
          <Plus className="w-4 h-4" />
          <span>Add New {activeSubTab.toUpperCase()}</span>
        </button>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveSubTab('depts')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-2 ${
            activeSubTab === 'depts' ? 'bg-blue-600 text-white shadow-sm' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Building className="w-3.5 h-3.5" /> Departments ({departments.length})
        </button>
        <button
          onClick={() => setActiveSubTab('cats')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-2 ${
            activeSubTab === 'cats' ? 'bg-blue-600 text-white shadow-sm' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Layers className="w-3.5 h-3.5" /> Categories ({categories.length})
        </button>
        <button
          onClick={() => setActiveSubTab('brands')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-2 ${
            activeSubTab === 'brands' ? 'bg-blue-600 text-white shadow-sm' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Tag className="w-3.5 h-3.5" /> Brands ({brands.length})
        </button>
        <button
          onClick={() => setActiveSubTab('locs')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-2 ${
            activeSubTab === 'locs' ? 'bg-blue-600 text-white shadow-sm' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <MapPin className="w-3.5 h-3.5" /> Storage Locations ({locations.length})
        </button>
      </div>

      {/* Master Data Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-slate-500">Loading master parameters...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase">
                  <th className="p-4">ID</th>
                  <th className="p-4">Name</th>
                  <th className="p-4">Code / Details</th>
                  <th className="p-4">Type</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {(activeSubTab === 'depts' ? departments :
                  activeSubTab === 'cats' ? categories :
                  activeSubTab === 'brands' ? brands : locations).map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition">
                    <td className="p-4 font-mono text-xs text-blue-600 font-bold">#{item.id}</td>
                    <td className="p-4 font-semibold text-slate-800">{item.name}</td>
                    <td className="p-4 font-mono text-xs text-slate-600">{item.code || 'N/A'}</td>
                    <td className="p-4 text-xs font-semibold text-slate-500">
                      <span className="px-2.5 py-1 bg-slate-100 rounded-full border">
                        {activeSubTab.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Master Data Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
            <div className="p-6 bg-slate-900 text-white flex justify-between items-center">
              <h3 className="font-bold text-lg">Add {activeSubTab.toUpperCase()} Record</h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateMaster} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Quality Assurance / Laptops"
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-xl outline-none text-sm focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {activeSubTab === 'depts' && (
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Department Code</label>
                  <input
                    type="text"
                    required
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="e.g. QA, HR, FIN"
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl outline-none text-sm focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              )}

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
                  {submitting ? 'Saving...' : 'Save Record'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}