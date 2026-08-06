import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import ActivityTimelineModal from '../common/ActivityTimelineModal';
import { Breadcrumbs } from '../common/UIComponents';
import { Box, Plus, Search, QrCode, AlertCircle, X, History } from 'lucide-react';

export default function AssetInventory() {
  const [assets, setAssets] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [modalOpen, setModalOpen] = useState<boolean>(false);

  // Timeline State
  const [timelineOpen, setTimelineOpen] = useState<boolean>(false);
  const [selectedAssetForTimeline, setSelectedAssetForTimeline] = useState<any>(null);

  // Master Data Dropdown States
  const [categories, setCategories] = useState<any[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [brands, setBrands] = useState<any[]>([]);
  const [locations, setLocations] = useState<any[]>([]);

  // Form Input States
  const [name, setName] = useState('');
  const [serialNumber, setSerialNumber] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [brandId, setBrandId] = useState('');
  const [locationId, setLocationId] = useState('');
  const [purchaseDate, setPurchaseDate] = useState('');
  const [warrantyExpiry, setWarrantyExpiry] = useState('');
  const [condition, setCondition] = useState('Good');
  const [status, setStatus] = useState('Available');
  const [submitting, setSubmitting] = useState(false);

  // Fetch Assets and Lookups
  const fetchData = async () => {
    try {
      setLoading(true);
      const [assetRes, catRes, deptRes, brandRes, locRes] = await Promise.all([
        api.get('/assets'),
        api.get('/categories').catch(() => ({ data: [] })),
        api.get('/departments').catch(() => ({ data: [] })),
        api.get('/brands').catch(() => ({ data: [] })),
        api.get('/locations').catch(() => ({ data: [] })),
      ]);

      setAssets(assetRes.data);
      setCategories(catRes.data);
      setDepartments(deptRes.data);
      setBrands(brandRes.data);
      setLocations(locRes.data);
    } catch (err: any) {
      setError('Failed to fetch data from server.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Handle Form Submission
  const handleRegisterAsset = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const generatedCode = `AST-${new Date().getFullYear()}-${String(assets.length + 1).padStart(4, '0')}`;

      await api.post('/assets', {
        asset_code: generatedCode,
        name,
        serial_number: serialNumber || null,
        category_id: categoryId,
        department_id: departmentId || null,
        brand_id: brandId || null,
        location_id: locationId || null,
        purchase_date: purchaseDate || null,
        warranty_expiry: warrantyExpiry || null,
        condition,
        status,
      });

      setModalOpen(false);
      setName('');
      setSerialNumber('');
      setCategoryId('');
      setDepartmentId('');
      setBrandId('');
      setLocationId('');
      setPurchaseDate('');
      setWarrantyExpiry('');
      
      fetchData();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Error registering asset.');
    } finally {
      setSubmitting(false);
    }
  };

  const filteredAssets = assets.filter(asset => 
    asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    asset.asset_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (asset.serial_number && asset.serial_number.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="assets-container space-y-6">
      {/* Enterprise Breadcrumb Navigation */}
      <Breadcrumbs items={[{ label: 'Asset Inventory', active: true }]} />

      {/* Action Header */}
      <div className="assets-header-action flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Company Asset Inventory</h2>
          <p className="text-sm text-slate-500">Track and manage hardware, testing equipment, and company devices.</p>
        </div>
        <button 
          onClick={() => setModalOpen(true)}
          className="flex items-center space-x-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md transition"
        >
          <Plus className="w-4 h-4" />
          <span>Register New Asset</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 flex items-center justify-between shadow-sm">
        <div className="relative w-72">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search code, name, or serial..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="text-xs text-slate-500 font-medium">
          Total Registered: <span className="text-slate-800 font-bold">{assets.length}</span>
        </div>
      </div>

      {/* Assets Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-slate-500">Loading asset inventory...</div>
        ) : error ? (
          <div className="p-8 text-center text-red-500 flex items-center justify-center space-x-2">
            <AlertCircle className="w-5 h-5" />
            <span>{error}</span>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase">
                  <th className="p-4">Asset Info</th>
                  <th className="p-4">Serial Number</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Department</th>
                  <th className="p-4">Condition</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredAssets.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-8 text-slate-400">
                      No assets found.
                    </td>
                  </tr>
                ) : (
                  filteredAssets.map((asset) => (
                    <tr key={asset.id} className="hover:bg-slate-50 transition">
                      <td className="p-4">
                        <div className="flex items-center space-x-3">
                          <div className="p-2.5 bg-slate-100 rounded-xl text-slate-600">
                            <Box className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-bold text-slate-800">{asset.name}</p>
                            <p className="text-xs text-blue-600 font-mono font-semibold">{asset.asset_code}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 font-mono text-xs text-slate-600">
                        {asset.serial_number || 'N/A'}
                      </td>
                      <td className="p-4 text-slate-600">{asset.category?.name || 'Uncategorized'}</td>
                      <td className="p-4 text-slate-600">{asset.department?.name || 'General'}</td>
                      <td className="p-4">
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200">
                          {asset.condition}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                          asset.status === 'Available' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                          asset.status === 'Borrowed' ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-red-50 text-red-700 border-red-200'
                        }`}>
                          {asset.status}
                        </span>
                      </td>
                      <td className="p-4 flex gap-1">
                        <button 
                          onClick={() => {
                            setSelectedAssetForTimeline(asset);
                            setTimelineOpen(true);
                          }}
                          className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition" 
                          title="View Activity Timeline"
                        >
                          <History className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition" title="View QR Code">
                          <QrCode className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* REGISTER NEW ASSET MODAL FORM */}
      {modalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-2xl w-full rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
            <div className="p-6 bg-slate-900 text-white flex justify-between items-center">
              <h3 className="font-bold text-lg">Register New Company Asset</h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRegisterAsset} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Asset Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Dell Workstation / Zebra Printer"
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl outline-none text-sm focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Serial Number</label>
                  <input
                    type="text"
                    value={serialNumber}
                    onChange={(e) => setSerialNumber(e.target.value)}
                    placeholder="SN-XXXX-XXXX"
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl outline-none text-sm focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Category</label>
                  <select
                    required
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl bg-white outline-none text-sm focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">-- Select Category --</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Department</label>
                  <select
                    value={departmentId}
                    onChange={(e) => setDepartmentId(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl bg-white outline-none text-sm focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">-- Assign Department --</option>
                    {departments.map((d) => (
                      <option key={d.id} value={d.id}>{d.name} ({d.code})</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Brand</label>
                  <select
                    value={brandId}
                    onChange={(e) => setBrandId(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl bg-white outline-none text-sm focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">-- Select Brand --</option>
                    {brands.map((b) => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Location</label>
                  <select
                    value={locationId}
                    onChange={(e) => setLocationId(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl bg-white outline-none text-sm focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">-- Storage Location --</option>
                    {locations.map((l) => (
                      <option key={l.id} value={l.id}>{l.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Purchase Date</label>
                  <input
                    type="date"
                    value={purchaseDate}
                    onChange={(e) => setPurchaseDate(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-xl text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Warranty Expiry</label>
                  <input
                    type="date"
                    value={warrantyExpiry}
                    onChange={(e) => setWarrantyExpiry(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-xl text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Condition</label>
                  <select
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl bg-white outline-none text-sm"
                  >
                    <option value="New">New</option>
                    <option value="Good">Good</option>
                    <option value="Fair">Fair</option>
                    <option value="Needs Repair">Needs Repair</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Initial Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl bg-white outline-none text-sm"
                  >
                    <option value="Available">Available</option>
                    <option value="In Maintenance">In Maintenance</option>
                  </select>
                </div>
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
                  {submitting ? 'Registering...' : 'Save Asset'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ACTIVITY TIMELINE DRAWER / MODAL */}
      <ActivityTimelineModal
        isOpen={timelineOpen}
        onClose={() => setTimelineOpen(false)}
        recordCode={selectedAssetForTimeline?.asset_code || 'AST-0001'}
        recordTitle={selectedAssetForTimeline?.name || 'Asset Record'}
      />
    </div>
  );
}