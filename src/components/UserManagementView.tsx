import React, { useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import {
  Users,
  UserPlus,
  Shield,
  KeyRound,
  CheckCircle2,
  XCircle,
  Edit2,
  X,
  Mail,
  Building2,
  Phone,
  AlertCircle
} from 'lucide-react';
import { getOfficersList, createOfficer, updateOfficer, resetOfficerPassword } from '../services/api';

interface UserManagementViewProps {
  currentUser: User;
}

export const UserManagementView: React.FC<UserManagementViewProps> = ({ currentUser }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('GOVERNMENT_OFFICER');
  const [district, setDistrict] = useState(currentUser.district || 'Nashik');
  const [designation, setDesignation] = useState('Revenue Officer');
  const [phone, setPhone] = useState('+91 98220 11223');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bannerMessage, setBannerMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const fetchUsers = async () => {
    try {
      const res = await getOfficersList();
      if (res.success && res.data) {
        setUsers(res.data);
      }
    } catch (err) {
      console.error('Failed to load officer registry:', err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const showFeedback = (text: string, type: 'success' | 'error' = 'success') => {
    setBannerMessage({ text, type });
    setTimeout(() => setBannerMessage(null), 5000);
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await createOfficer({
        name,
        email,
        role,
        district,
        designation,
        phone
      });
      setIsSubmitting(false);
      if (res.success && res.data) {
        setUsers(prev => [...prev, res.data!]);
        setShowCreateModal(false);
        setName('');
        setEmail('');
        showFeedback(res.message || `Officer ${res.data.name} onboarded successfully with temporary password.`);
      } else {
        showFeedback(res.message || 'Failed to register officer', 'error');
      }
    } catch (err) {
      setIsSubmitting(false);
      showFeedback('Network error while creating officer', 'error');
    }
  };

  const handleToggleActive = async (userToToggle: User) => {
    try {
      const res = await updateOfficer(userToToggle.id, { active: !userToToggle.active });
      if (res.success && res.data) {
        setUsers(prev => prev.map(u => u.id === userToToggle.id ? res.data! : u));
        showFeedback(`Officer ${userToToggle.name} is now ${!userToToggle.active ? 'Active' : 'Deactivated'}.`);
      } else {
        showFeedback(res.message || 'Failed to update officer status', 'error');
      }
    } catch (err) {
      showFeedback('Failed to update officer status', 'error');
    }
  };

  const handleResetPassword = async (officer: User) => {
    try {
      const res = await resetOfficerPassword(officer.id);
      if (res.success) {
        showFeedback(`Default credentials restored for ${officer.name}: GovPortal@2026`);
      } else {
        showFeedback(res.message || 'Password reset failed', 'error');
      }
    } catch {
      showFeedback('Network error during password reset', 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-800">
              Administrative Control
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">
            District Revenue Staff & Role Management
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 max-w-2xl">
            Provision official accounts, assign district jurisdictions, configure RBAC permissions, and manage officer credentials.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="w-full sm:w-auto px-4 py-2 text-xs font-bold text-white bg-[#166534] hover:bg-[#14532d] rounded-md transition shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          Provision New Officer
        </button>
      </div>

      {/* Dynamic Feedback Banner */}
      {bannerMessage && (
        <div className={`p-4 rounded-lg border text-xs flex items-center justify-between transition ${
          bannerMessage.type === 'success' 
            ? 'bg-emerald-50 border-emerald-200 text-emerald-900' 
            : 'bg-red-50 border-red-200 text-red-900'
        }`}>
          <div className="flex items-center gap-2 font-medium">
            {bannerMessage.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            )}
            <span>{bannerMessage.text}</span>
          </div>
          <button 
            onClick={() => setBannerMessage(null)}
            className="text-slate-400 hover:text-slate-700 p-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Users Table */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50/60 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-900">
            Registered Revenue Personnel ({users.length})
          </span>
          <span className="text-[11px] text-slate-500">
            District: <strong>{currentUser.district}</strong>
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Officer Name</th>
                <th className="px-4 py-3">Official Email</th>
                <th className="px-4 py-3">Assigned Role</th>
                <th className="px-4 py-3">District & Office</th>
                <th className="px-4 py-3">Designation</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50 transition">
                  <td className="px-4 py-3 font-bold text-slate-900">
                    {u.name}
                  </td>
                  <td className="px-4 py-3 font-mono text-slate-600">
                    {u.email}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold ${
                      u.role === 'DISTRICT_ADMIN'
                        ? 'bg-emerald-100 text-emerald-800'
                        : u.role === 'VERIFICATION_OFFICER'
                        ? 'bg-amber-100 text-amber-800'
                        : u.role === 'GOVERNMENT_OFFICER'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-purple-100 text-purple-800'
                    }`}>
                      {u.role.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-800">
                    {u.district}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {u.designation}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 text-[11px] font-semibold ${
                      u.active ? 'text-emerald-700' : 'text-slate-400'
                    }`}>
                      {u.active ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                      {u.active ? 'Active' : 'Deactivated'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleResetPassword(u)}
                        className="p-1 text-slate-600 hover:text-amber-700 hover:bg-amber-50 rounded"
                        title="Reset Officer Password"
                      >
                        <KeyRound className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleToggleActive(u)}
                        className={`px-2 py-1 text-[11px] font-semibold rounded transition ${
                          u.active
                            ? 'text-red-700 bg-red-50 hover:bg-red-100'
                            : 'text-emerald-700 bg-emerald-50 hover:bg-emerald-100'
                        }`}
                      >
                        {u.active ? 'Deactivate' : 'Activate'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Provision Officer Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-2xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg border border-slate-300 overflow-hidden">
            <div className="bg-slate-900 text-white px-5 py-3.5 flex items-center justify-between">
              <h3 className="text-sm font-bold">Provision New Revenue Officer</h3>
              <button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Full Name & Rank *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ramesh Chandra, Tehsildar"
                  className="w-full px-3 py-2 border border-slate-300 rounded focus:ring-1 focus:ring-[#166534] text-slate-900"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Official Gov Email *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ramesh.chandra@bhulekh.gov.in"
                  className="w-full px-3 py-2 border border-slate-300 rounded focus:ring-1 focus:ring-[#166534] text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">System Role *</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as UserRole)}
                    className="w-full px-3 py-2 border border-slate-300 rounded bg-white text-slate-900"
                  >
                    <option value="GOVERNMENT_OFFICER">Government Officer (Upload/OCR)</option>
                    <option value="VERIFICATION_OFFICER">Verification Officer (Gazetted)</option>
                    <option value="DISTRICT_ADMIN">District Administrator</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Assigned District *</label>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded bg-white text-slate-900"
                  >
                    <option value="Nashik">Nashik</option>
                    <option value="Pune">Pune</option>
                    <option value="Nagpur">Nagpur</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Designation</label>
                  <input
                    type="text"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded text-slate-900"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Contact Phone</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded text-slate-900"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 text-slate-600 hover:text-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 bg-[#166534] hover:bg-[#14532d] text-white font-bold rounded shadow-xs"
                >
                  {isSubmitting ? 'Registering...' : 'Provision Officer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
