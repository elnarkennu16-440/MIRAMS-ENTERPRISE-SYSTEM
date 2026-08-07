import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import { 
  Users, UserCheck, Clock, ShieldCheck, XCircle, CheckCircle2, 
  AlertTriangle, RefreshCw, UserPlus, Search, X
} from 'lucide-react';

export default function UsersAndRoles() {
  const [activeSubTab, setActiveSubTab] = useState<'approved' | 'pending'>('pending');
  const [users, setUsers] = useState<any[]>([]);
  const [pendingUsers, setPendingUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Modals State
  const [approvalModalUser, setApprovalModalUser] = useState<any>(null);
  const [selectedFinalRole, setSelectedFinalRole] = useState<string>('Employee');
  const [rejectionModalUser, setRejectionModalUser] = useState<any>(null);
  const [rejectionReason, setRejectionReason] = useState<string>('');
  const [editRoleModalUser, setEditRoleModalUser] = useState<any>(null);
  const [newAssignedRole, setNewAssignedRole] = useState<string>('Employee');

  const availableRoles = [
    'Employee',
    'Department Manager',
    'IT Admin',
    'Warehouse Staff',
    'Maintenance',
    'HR',
    'Executive Viewer',
    'Super Admin'
  ];

  const fetchUserData = async () => {
    setLoading(true);
    setStatusMessage(null);
    try {
      const [allRes, pendingRes] = await Promise.all([
        api.get('/users').catch(() => ({ data: [] })),
        api.get('/users/pending').catch(() => ({ data: [] }))
      ]);

      setUsers(Array.isArray(allRes.data) ? allRes.data : []);
      setPendingUsers(Array.isArray(pendingRes.data) ? pendingRes.data : []);
    } catch (err: any) {
      console.error('Fetch Users Error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  const handleApproveSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!approvalModalUser) return;

    try {
      await api.post(`/users/${approvalModalUser.id}/approve`, {
        assigned_role: selectedFinalRole
      });
      setStatusMessage({ 
        type: 'success', 
        text: `Account for ${approvalModalUser.name} has been approved as ${selectedFinalRole}.` 
      });
      setApprovalModalUser(null);
      fetchUserData();
    } catch (err: any) {
      setStatusMessage({ 
        type: 'error', 
        text: err.response?.data?.message || 'Failed to approve user registration.' 
      });
    }
  };

  const handleRejectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectionModalUser) return;

    try {
      await api.post(`/users/${rejectionModalUser.id}/reject`, {
        rejection_reason: rejectionReason
      });
      setStatusMessage({ 
        type: 'success', 
        text: `Registration request for ${rejectionModalUser.name} has been rejected.` 
      });
      setRejectionModalUser(null);
      setRejectionReason('');
      fetchUserData();
    } catch (err: any) {
      setStatusMessage({ 
        type: 'error', 
        text: err.response?.data?.message || 'Failed to reject registration.' 
      });
    }
  };

  const handleToggleStatus = async (user: any) => {
    const isCurrentlySuspended = user.status === 'suspended';
    const endpoint = isCurrentlySuspended ? `/users/${user.id}/reactivate` : `/users/${user.id}/suspend`;
    const actionLabel = isCurrentlySuspended ? 'reactivated' : 'suspended';

    try {
      await api.post(endpoint);
      setStatusMessage({ type: 'success', text: `Account for ${user.name} has been ${actionLabel}.` });
      fetchUserData();
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.response?.data?.message || `Failed to modify account status.` });
    }
  };

  const handleUpdateRoleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editRoleModalUser) return;

    try {
      await api.patch(`/users/${editRoleModalUser.id}/role`, {
        role: newAssignedRole
      });
      setStatusMessage({ type: 'success', text: `Role updated for ${editRoleModalUser.name}.` });
      setEditRoleModalUser(null);
      fetchUserData();
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.response?.data?.message || 'Failed to update role.' });
    }
  };

  // Filter Active vs Pending Lists safely
  const filteredUsers = users.filter((u) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    const roleName = u.roles?.[0]?.name || '';
    return (
      (u.name && u.name.toLowerCase().includes(term)) ||
      (u.email && u.email.toLowerCase().includes(term)) ||
      (u.department_name && u.department_name.toLowerCase().includes(term)) ||
      roleName.toLowerCase().includes(term)
    );
  });

  const filteredPending = pendingUsers.filter((u) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      (u.name && u.name.toLowerCase().includes(term)) ||
      (u.email && u.email.toLowerCase().includes(term)) ||
      (u.department_name && u.department_name.toLowerCase().includes(term)) ||
      (u.requested_role && u.requested_role.toLowerCase().includes(term))
    );
  });

  return (
    <div className="space-y-6">
      
      {/* Header & Sub-Tabs Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-xl backdrop-blur-md">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-amber-400" />
            <h2 className="text-xl font-black text-white">Users & Role Security Center</h2>
          </div>
          <p className="text-xs text-slate-400">Manage multi-user accounts, approve pending requisitions, and confirm Spatie RBAC authorizations.</p>
        </div>

        {/* View Switcher Sub-Tabs */}
        <div className="flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 self-start sm:self-auto">
          <button
            onClick={() => { setActiveSubTab('pending'); setSearchTerm(''); }}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-2 ${
              activeSubTab === 'pending'
                ? 'bg-amber-500 text-slate-950 shadow-md font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            Pending Registrations ({pendingUsers.length})
          </button>

          <button
            onClick={() => { setActiveSubTab('approved'); setSearchTerm(''); }}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-2 ${
              activeSubTab === 'approved'
                ? 'bg-amber-500 text-slate-950 shadow-md font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            Active User Directory ({users.length})
          </button>
        </div>
      </div>

      {/* Global Status Banner Alert */}
      {statusMessage && (
        <div className={`p-4 rounded-2xl border flex items-center justify-between text-xs font-bold animate-fadeIn ${
          statusMessage.type === 'success' 
            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
            : 'bg-red-500/10 border-red-500/30 text-red-400'
        }`}>
          <div className="flex items-center gap-2">
            {statusMessage.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
            <span>{statusMessage.text}</span>
          </div>
          <button onClick={() => setStatusMessage(null)} className="hover:opacity-80">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Search Bar */}
      <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 shadow-md flex items-center gap-3">
        <Search className="w-4 h-4 text-amber-400 shrink-0" />
        <input 
          type="text"
          placeholder={activeSubTab === 'pending' ? "Search pending requests..." : "Search active users..."}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-transparent border-none text-white text-xs focus:outline-none placeholder-slate-500"
        />
        {searchTerm && (
          <button onClick={() => setSearchTerm('')} className="text-xs text-slate-400 hover:text-white mr-2">Clear</button>
        )}
        <button onClick={fetchUserData} className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-amber-400 transition" title="Refresh Users">
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* TAB 1: PENDING REGISTRATIONS TABLE */}
      {activeSubTab === 'pending' && (
        <div className="bg-slate-900/90 rounded-2xl border border-slate-800 shadow-xl overflow-hidden">
          <div className="p-4 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between">
            <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
              <Clock className="w-4 h-4" /> Requisitions Awaiting Approval
            </h3>
            <span className="text-[11px] text-slate-400">Total Pending: {filteredPending.length}</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950 text-amber-400 text-[11px] uppercase tracking-wider border-b border-slate-800">
                  <th className="p-4">User Details</th>
                  <th className="p-4">Department</th>
                  <th className="p-4">Requested Role</th>
                  <th className="p-4">Registration Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Super Admin Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-xs">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-slate-500">Loading pending registrations...</td>
                  </tr>
                ) : filteredPending.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-slate-500">No pending account registration requests found.</td>
                  </tr>
                ) : (
                  filteredPending.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-800/40 transition">
                      <td className="p-4">
                        <p className="font-bold text-white">{u.name}</p>
                        <p className="text-[11px] text-slate-400">{u.email}</p>
                      </td>
                      <td className="p-4 text-slate-300 font-medium">{u.department_name || 'N/A'}</td>
                      <td className="p-4">
                        <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-400 font-extrabold text-[11px] border border-amber-500/20">
                          {u.requested_role || 'Employee'}
                        </span>
                      </td>
                      <td className="p-4 text-slate-400">{new Date(u.created_at).toLocaleDateString()}</td>
                      <td className="p-4">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 text-[10px] font-bold border border-amber-500/30">
                          <Clock className="w-3 h-3" /> Pending Review
                        </span>
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => {
                            setApprovalModalUser(u);
                            setSelectedFinalRole(u.requested_role || 'Employee');
                          }}
                          className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-extrabold text-[11px] shadow-md transition inline-flex items-center gap-1"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                        </button>
                        <button
                          onClick={() => {
                            setRejectionModalUser(u);
                            setRejectionReason('');
                          }}
                          className="px-3 py-1.5 rounded-xl bg-slate-950 border border-red-500/30 text-red-400 hover:bg-red-500/10 font-bold text-[11px] transition inline-flex items-center gap-1"
                        >
                          <XCircle className="w-3.5 h-3.5" /> Reject
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: ACTIVE USER DIRECTORY TABLE */}
      {activeSubTab === 'approved' && (
        <div className="bg-slate-900/90 rounded-2xl border border-slate-800 shadow-xl overflow-hidden">
          <div className="p-4 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between">
            <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
              <UserCheck className="w-4 h-4" /> Active & Authorized Workspace Users
            </h3>
            <span className="text-[11px] text-slate-400">Total Active: {filteredUsers.length}</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950 text-amber-400 text-[11px] uppercase tracking-wider border-b border-slate-800">
                  <th className="p-4">User</th>
                  <th className="p-4">Department</th>
                  <th className="p-4">Assigned Spatie Role</th>
                  <th className="p-4">Account Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-xs">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-slate-500">Loading directory...</td>
                  </tr>
                ) : filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-slate-500">No active accounts found.</td>
                  </tr>
                ) : (
                  filteredUsers.map((u) => {
                    const roleName = u.roles?.[0]?.name || 'Unassigned';
                    const isSuperAdmin = u.email === 'admin@mirams.com';

                    return (
                      <tr key={u.id} className="hover:bg-slate-800/40 transition">
                        <td className="p-4">
                          <p className="font-bold text-white flex items-center gap-1.5">
                            {u.name}
                            {isSuperAdmin && (
                              <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 text-[9px] font-black uppercase">
                                Permanent Admin
                              </span>
                            )}
                          </p>
                          <p className="text-[11px] text-slate-400">{u.email}</p>
                        </td>
                        <td className="p-4 text-slate-300 font-medium">{u.department_name || 'System Central'}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-lg font-extrabold text-[11px] border ${
                            roleName === 'Super Admin' ? 'bg-amber-500/20 text-amber-400 border-amber-500/40' :
                            roleName === 'IT Admin' ? 'bg-blue-500/20 text-blue-400 border-blue-500/40' :
                            'bg-slate-800 text-slate-200 border-slate-700'
                          }`}>
                            {roleName}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                            u.status === 'approved' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' :
                            u.status === 'suspended' ? 'bg-orange-500/10 text-orange-400 border-orange-500/30' :
                            'bg-red-500/10 text-red-400 border-red-500/30'
                          }`}>
                            {u.status === 'approved' ? 'Approved' : u.status === 'suspended' ? 'Suspended' : 'Rejected'}
                          </span>
                        </td>
                        <td className="p-4 text-right space-x-2">
                          {!isSuperAdmin && (
                            <>
                              <button
                                onClick={() => {
                                  setEditRoleModalUser(u);
                                  setNewAssignedRole(roleName);
                                }}
                                className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 hover:border-amber-500/40 text-slate-300 font-semibold text-[11px] transition"
                              >
                                Modify Role
                              </button>
                              <button
                                onClick={() => handleToggleStatus(u)}
                                className={`px-3 py-1.5 rounded-xl font-bold text-[11px] transition border ${
                                  u.status === 'suspended'
                                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20'
                                    : 'bg-red-500/10 text-red-400 border-red-500/30 hover:bg-red-500/20'
                                }`}
                              >
                                {u.status === 'suspended' ? 'Reactivate' : 'Suspend'}
                              </button>
                            </>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* APPROVAL MODAL */}
      {approvalModalUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="max-w-md w-full p-6 rounded-3xl bg-slate-900 border border-amber-500/40 shadow-2xl space-y-5 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-extrabold text-white text-base flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-amber-400" /> Confirm Account Approval
              </h3>
              <button onClick={() => setApprovalModalUser(null)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs space-y-1.5 text-slate-300">
              <p><strong className="text-white">Applicant:</strong> {approvalModalUser.name}</p>
              <p><strong className="text-white">Email:</strong> {approvalModalUser.email}</p>
              <p><strong className="text-white">Department:</strong> {approvalModalUser.department_name}</p>
              <p><strong className="text-white">Requested Role:</strong> <span className="text-amber-400 font-bold">{approvalModalUser.requested_role}</span></p>
            </div>

            <form onSubmit={handleApproveSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                  Final Authorized Role Assignment
                </label>
                <select
                  value={selectedFinalRole}
                  onChange={(e) => setSelectedFinalRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-amber-400 font-bold text-xs focus:border-amber-500 focus:outline-none"
                >
                  {availableRoles.map((role) => (
                    <option key={role} value={role} className="text-white bg-slate-900">
                      {role}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setApprovalModalUser(null)}
                  className="px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 text-xs font-black uppercase tracking-wider shadow-lg shadow-orange-500/20"
                >
                  Confirm & Authorize
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* REJECTION MODAL */}
      {rejectionModalUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="max-w-md w-full p-6 rounded-3xl bg-slate-900 border border-red-500/40 shadow-2xl space-y-5 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-extrabold text-white text-base flex items-center gap-2">
                <XCircle className="w-5 h-5 text-red-400" /> Reject Account Registration
              </h3>
              <button onClick={() => setRejectionModalUser(null)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-300">
              Are you sure you want to reject registration for <strong className="text-white">{rejectionModalUser.name}</strong> ({rejectionModalUser.email})?
            </p>

            <form onSubmit={handleRejectSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                  Optional Rejection Reason
                </label>
                <textarea
                  rows={3}
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  placeholder="e.g. Unverified corporate department affiliation."
                  className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:border-red-500 focus:outline-none"
                />
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setRejectionModalUser(null)}
                  className="px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-black uppercase tracking-wider shadow-lg shadow-red-600/20"
                >
                  Reject Registration
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT ROLE MODAL */}
      {editRoleModalUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="max-w-md w-full p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-5 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-extrabold text-white text-base">Modify Spatie Role</h3>
              <button onClick={() => setEditRoleModalUser(null)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-300">
              Update authorized role for <strong className="text-white">{editRoleModalUser.name}</strong>.
            </p>

            <form onSubmit={handleUpdateRoleSubmit} className="space-y-4">
              <div>
                <select
                  value={newAssignedRole}
                  onChange={(e) => setNewAssignedRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-amber-400 font-bold text-xs focus:border-amber-500 focus:outline-none"
                >
                  {availableRoles.map((role) => (
                    <option key={role} value={role} className="text-white bg-slate-900">
                      {role}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setEditRoleModalUser(null)}
                  className="px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-black uppercase tracking-wider"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}