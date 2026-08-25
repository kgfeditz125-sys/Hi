import React, { useState } from 'react';
import { 
  X, CheckCircle2, XCircle, Search, KeyRound, 
  Download, Check, ShieldCheck, Lock, ArrowRight, ToggleLeft, ToggleRight
} from 'lucide-react';
import { Student } from '../types';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  students: Student[];
  onUpdateStatus: (studentId: string, newStatus: 'Paid' | 'Not Paid') => Promise<void>;
  onBatchUpdate: (updatedStudents: Student[]) => Promise<void>;
  isLoading: boolean;
  saveStatusMessage: string | null;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  isOpen,
  onClose,
  students,
  onUpdateStatus,
  isLoading,
  saveStatusMessage,
}) => {
  const [filter, setFilter] = useState<'All' | 'Paid' | 'Not Paid'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'fees' | 'password'>('fees');
  
  // Password change state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordMsg, setPasswordMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [changingPass, setChangingPass] = useState(false);

  if (!isOpen) return null;

  // Summary statistics
  const totalStudents = students.length;
  const paidStudents = students.filter(s => s.paymentStatus === 'Paid').length;
  const notPaidStudents = students.filter(s => s.paymentStatus === 'Not Paid').length;
  const feePerStudent = 1500;

  // Filtered student list
  const filteredStudents = students.filter(student => {
    const matchesFilter = filter === 'All' ? true : student.paymentStatus === filter;
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          String(student.rollNo).includes(searchQuery);
    return matchesFilter && matchesSearch;
  });

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setPasswordMsg({ type: 'error', text: 'New passwords do not match' });
      return;
    }
    if (newPassword.length < 4) {
      setPasswordMsg({ type: 'error', text: 'Password must be at least 4 characters' });
      return;
    }

    setChangingPass(true);
    setPasswordMsg(null);

    try {
      const res = await fetch('/api/admin/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setPasswordMsg({ type: 'success', text: 'Password updated successfully!' });
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        setPasswordMsg({ type: 'error', text: data.error || 'Failed to update password' });
      }
    } catch (err) {
      setPasswordMsg({ type: 'error', text: 'Server connection error' });
    } finally {
      setChangingPass(false);
    }
  };

  const handlePrintSummary = () => {
    window.print();
  };

  return (
    <div 
      id="admin-panel-overlay" 
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 md:p-6 animate-in fade-in duration-150"
    >
      <div 
        id="admin-panel-container"
        className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[94vh] my-auto"
      >
        
        {/* Header - No Sign In / Sign Out button */}
        <div className="bg-slate-900 text-white px-4 sm:px-6 py-3.5 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-amber-400 shrink-0">
              <Lock className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-bold font-['Outfit',sans-serif] text-white truncate">
                Teacher Fee Manager (Class 9)
              </h2>
              <p className="text-[11px] text-slate-400 truncate">
                Rankers Academy • Javed Sir
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Close admin panel"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-slate-100 px-4 sm:px-6 py-2 border-b border-slate-200 flex items-center justify-between text-xs font-semibold shrink-0 gap-2">
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setActiveTab('fees')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                activeTab === 'fees'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Student Fees ({paidStudents}/{totalStudents} Paid)
            </button>
            <button
              onClick={() => setActiveTab('password')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                activeTab === 'password'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Change PIN
            </button>
          </div>

          {/* Real-time sync message */}
          {saveStatusMessage && (
            <div className="flex items-center gap-1 text-[11px] text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-200 truncate">
              <Check className="w-3 h-3 text-emerald-600 shrink-0" />
              <span className="truncate">{saveStatusMessage}</span>
            </div>
          )}
        </div>

        {/* Tab 1: Fees Management */}
        {activeTab === 'fees' && (
          <div className="p-3 sm:p-5 overflow-y-auto space-y-4">
            
            {/* Quick Summary Cards (Mobile Optimized) */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              
              {/* Total */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 sm:p-3 text-center">
                <p className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase">
                  Total Class 9
                </p>
                <div className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
                  {totalStudents}
                </div>
                <span className="text-[10px] text-slate-400">Students</span>
              </div>

              {/* Paid Students */}
              <div className="bg-emerald-50 border border-emerald-200/80 rounded-xl p-2.5 sm:p-3 text-center">
                <p className="text-[10px] sm:text-xs font-bold text-emerald-800 uppercase">
                  Paid
                </p>
                <div className="text-xl sm:text-2xl font-extrabold text-emerald-700 mt-0.5">
                  {paidStudents}
                </div>
                <span className="text-[10px] font-semibold text-emerald-600">
                  ₹{(paidStudents * feePerStudent).toLocaleString('en-IN')}
                </span>
              </div>

              {/* Not Paid Students */}
              <div className="bg-rose-50 border border-rose-200/80 rounded-xl p-2.5 sm:p-3 text-center">
                <p className="text-[10px] sm:text-xs font-bold text-rose-800 uppercase">
                  Pending
                </p>
                <div className="text-xl sm:text-2xl font-extrabold text-rose-700 mt-0.5">
                  {notPaidStudents}
                </div>
                <span className="text-[10px] font-semibold text-rose-600">
                  ₹{(notPaidStudents * feePerStudent).toLocaleString('en-IN')}
                </span>
              </div>

            </div>

            {/* Filter & Search Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
              
              <div className="flex items-center gap-1">
                {(['All', 'Paid', 'Not Paid'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setFilter(tab)}
                    className={`flex-1 sm:flex-initial px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer text-center ${
                      filter === tab
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                    }`}
                  >
                    {tab} ({tab === 'All' ? totalStudents : tab === 'Paid' ? paidStudents : notPaidStudents})
                  </button>
                ))}
              </div>

              <div className="relative flex-1 sm:max-w-xs">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search student..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900"
                />
              </div>

            </div>

            {/* Student List - Mobile Card / Responsive Stack Format (Zero Cut-Off) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between px-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <span>Student Name (Class 9)</span>
                <span>Toggle Fee Status</span>
              </div>

              {filteredStudents.length === 0 ? (
                <div className="py-8 text-center text-slate-500 text-xs bg-slate-50 rounded-xl border border-slate-200">
                  No students found matching your search.
                </div>
              ) : (
                filteredStudents.map((student, idx) => {
                  const isPaid = student.paymentStatus === 'Paid';
                  const initials = student.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .toUpperCase()
                    .slice(0, 2);

                  return (
                    <div 
                      key={student.id || student.rollNo || idx} 
                      id={`admin-student-row-${student.rollNo || idx + 1}`}
                      className="bg-white border border-slate-200 rounded-xl p-3 sm:p-3.5 shadow-xs flex flex-wrap items-center justify-between gap-2.5 transition-all hover:border-slate-300"
                    >
                      {/* Left: Info */}
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                          isPaid 
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                            : 'bg-rose-100 text-rose-800 border border-rose-200'
                        }`}>
                          {initials}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[11px] font-bold text-slate-400 shrink-0">
                              #{student.rollNo || idx + 1}
                            </span>
                            <h4 className="text-xs sm:text-sm font-bold text-slate-900 font-['Outfit',sans-serif] truncate">
                              {student.name}
                            </h4>
                          </div>
                          <p className="text-[11px] text-slate-500">
                            Fee: ₹{student.monthlyFee.toLocaleString('en-IN')}/mo
                          </p>
                        </div>
                      </div>

                      {/* Right: Direct 1-Tap Toggle Button */}
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          id={`toggle-btn-${student.rollNo || idx + 1}`}
                          onClick={() => onUpdateStatus(student.id || String(student.rollNo) || student.name, isPaid ? 'Not Paid' : 'Paid')}
                          disabled={isLoading}
                          aria-label={`Toggle fee status for ${student.name}. Currently ${student.paymentStatus}`}
                          className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer select-none active:scale-95 ${
                            isPaid
                              ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs'
                              : 'bg-rose-600 hover:bg-rose-700 text-white shadow-xs'
                          }`}
                        >
                          {isPaid ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 text-emerald-200 shrink-0" />
                              <span>Paid</span>
                              <span className="text-[10px] bg-emerald-800/60 px-1.5 py-0.5 rounded text-emerald-100 font-normal">
                                Tap to change
                              </span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-4 h-4 text-rose-200 shrink-0" />
                              <span>Not Paid</span>
                              <span className="text-[10px] bg-rose-800/60 px-1.5 py-0.5 rounded text-rose-100 font-normal">
                                Tap to mark paid
                              </span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Persistent Storage Notice */}
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 flex items-center justify-between gap-2 text-xs text-slate-600">
              <div className="flex items-center gap-2 min-w-0">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="text-[11px] truncate">
                  Changes save instantly and update all visitors on the website.
                </span>
              </div>
              <button
                onClick={handlePrintSummary}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-semibold shrink-0 cursor-pointer"
              >
                <Download className="w-3 h-3" />
                <span className="hidden sm:inline">Print</span>
              </button>
            </div>

          </div>
        )}

        {/* Tab 2: Change Password */}
        {activeTab === 'password' && (
          <div className="p-4 sm:p-6 max-w-sm mx-auto w-full space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 font-['Outfit',sans-serif]">
                Change Admin PIN
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Default password is <code className="bg-slate-100 px-1 py-0.5 rounded font-mono font-bold text-slate-800">0000</code>.
              </p>
            </div>

            {passwordMsg && (
              <div className={`p-2.5 rounded-lg text-xs font-medium ${
                passwordMsg.type === 'success' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'
              }`}>
                {passwordMsg.text}
              </div>
            )}

            <form onSubmit={handlePasswordChange} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Current Password
                </label>
                <input
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current PIN (0000)"
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  New Password
                </label>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="At least 4 digits"
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter new PIN"
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={changingPass}
                className="w-full py-2 px-4 rounded-lg bg-slate-900 text-white font-semibold text-xs hover:bg-slate-800 transition-colors disabled:opacity-50 cursor-pointer"
              >
                {changingPass ? 'Saving...' : 'Update PIN'}
              </button>
            </form>
          </div>
        )}

        {/* Footer - Done / Close button locks portal */}
        <div className="bg-slate-50 px-4 sm:px-6 py-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500 shrink-0">
          <span className="text-[11px]">Rankers Academy • Jamui</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors cursor-pointer shadow-xs"
          >
            Done & Lock Portal
          </button>
        </div>

      </div>
    </div>
  );
};
