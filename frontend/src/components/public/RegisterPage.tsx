import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Shield, ArrowLeft, CheckCircle2, UserPlus, Lock, Building2, UserCheck } from 'lucide-react';

interface RegisterPageProps {
  onBackToLogin: () => void;
  onGoToHome: () => void;
}

export default function RegisterPage({ onBackToLogin, onGoToHome }: RegisterPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [departmentName, setDepartmentName] = useState('');
  const [requestedRole, setRequestedRole] = useState('Employee');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  
  const [departments, setDepartments] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Requestable roles list (Strict Rule: EXCLUDES Super Admin)
  const requestableRoles = [
    'Employee',
    'Department Manager',
    'IT Admin',
    'Warehouse Staff',
    'Maintenance',
    'HR',
    'Executive Viewer'
  ];

  useEffect(() => {
    // Fetch departments for lookup dropdown
    const fetchDepartments = async () => {
      try {
        const res = await api.get('/departments');
        setDepartments(res.data || []);
        if (res.data && res.data.length > 0) {
          setDepartmentName(res.data[0].name || res.data[0]);
        } else {
          setDepartmentName('Information Technology');
        }
      } catch (e) {
        setDepartmentName('Information Technology');
      }
    };
    fetchDepartments();
  }, []);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== passwordConfirmation) {
      setError('Passwords do not match. Please check your password confirmation.');
      return;
    }

    setLoading(true);

    try {
      await api.post('/register', {
        name,
        email,
        department_name: departmentName,
        requested_role: requestedRole,
        password,
        password_confirmation: passwordConfirmation
      });

      setSubmitted(true);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed. Please check your inputs.');
    } finally {
      setLoading(false);
    }
  };

 // SUCCESS STATE SCREEN WITH HIGH-VISIBILITY BACKGROUND IMAGE
  if (submitted) {
    return (
      <div className="relative min-h-screen bg-slate-950 flex items-center justify-center p-6 text-white font-sans overflow-hidden">
        
        {/* Adjusted Background Image for High Visibility */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img 
            src="/hero-bg.jpg" 
            alt="Manufacturing Floor" 
            className="w-full h-full object-cover object-center opacity-75 brightness-90 contrast-110" 
          />
          {/* Subtle vignette gradient so details remain visible */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/40 to-slate-950/80"></div>
          <div className="absolute inset-0 bg-slate-950/20"></div>
        </div>

        {/* Elevated Confirmation Glass Card */}
        <div className="relative z-10 max-w-md w-full p-8 rounded-3xl bg-slate-950/90 border border-amber-500/50 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-md space-y-6 text-center animate-fadeIn">
          
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto shadow-inner">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-black text-white tracking-tight drop-shadow">Registration Submitted!</h2>
            <p className="text-[11px] text-amber-400 font-bold uppercase tracking-widest bg-amber-500/10 py-1 px-3 rounded-full inline-block border border-amber-500/30 shadow-sm">
              Account Status: Pending Approval
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 text-left text-xs text-slate-200 space-y-2 leading-relaxed shadow-inner">
            <p><strong className="text-white">Full Name:</strong> {name}</p>
            <p><strong className="text-white">Corporate Email:</strong> {email}</p>
            <p><strong className="text-white">Department:</strong> {departmentName}</p>
            <p><strong className="text-white">Requested Role:</strong> <span className="text-amber-400 font-bold">{requestedRole}</span></p>
            <hr className="border-slate-800 my-2" />
            <p className="text-slate-400 text-[11px]">
              Your account has been created and is currently awaiting Super Admin review. You will receive authorization once approved.
            </p>
          </div>

          <button
            onClick={onBackToLogin}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-black text-xs uppercase tracking-widest transition flex items-center justify-center gap-2 shadow-2xl shadow-orange-500/30 hover:scale-[1.01] active:scale-[0.99]"
          >
            <ArrowLeft className="w-4 h-4" /> Return to Sign In
          </button>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col md:flex-row text-white font-sans max-w-full overflow-x-hidden">
      
      {/* Left Side: Manufacturing Hero Brand Side */}
      <div className="relative md:w-1/2 min-h-[35vh] md:min-h-screen flex flex-col justify-between p-6 md:p-12 overflow-hidden border-b md:border-b-0 md:border-r border-slate-800/80">
        <div className="absolute inset-0 z-0">
          <img src="/hero-bg.jpg" alt="Manufacturing Floor" className="w-full h-full object-cover opacity-35 brightness-75 contrast-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>
        </div>

        <div className="relative z-10 flex items-center justify-between">
          <button 
            onClick={onBackToLogin} 
            className="px-4 py-2 rounded-xl bg-slate-950/80 border border-slate-700/80 text-slate-200 hover:text-amber-400 font-bold text-xs uppercase tracking-wider flex items-center gap-2 backdrop-blur-md transition shadow-lg"
          >
            <ArrowLeft className="w-4 h-4" /> Sign In Gateway
          </button>

          <button 
            onClick={onGoToHome}
            className="text-xs text-slate-400 hover:text-white transition font-semibold"
          >
            Corporate Home
          </button>
        </div>

        <div className="relative z-10 space-y-4 max-w-lg my-auto pt-6">
          <div className="mb-2">
            <img src="/logo.png" alt="MIRAMS Enterprise Logo" className="h-10 sm:h-12 w-auto object-contain" />
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-white leading-tight">
            Account Registration
          </h1>
          <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-medium">
            Register your enterprise profile to request access to the MIRAMS asset tracking and operational portal.
          </p>
        </div>

        <div className="relative z-10 text-[11px] text-slate-400 font-medium">
          MIRAMS Enterprise Portal • Multi-User Onboarding
        </div>
      </div>

      {/* Right Side: Modern Registration Form Card */}
      <div className="md:w-1/2 flex items-center justify-center p-6 md:p-12 bg-slate-950">
        <div className="max-w-md w-full p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-5">
          
          <div className="space-y-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-[11px] font-bold uppercase tracking-wider">
              <UserPlus className="w-3.5 h-3.5" /> New Account Requisition
            </div>
            <h2 className="text-2xl font-black text-white">Create Account</h2>
            <p className="text-xs text-slate-400">Fill in your corporate details to request portal access.</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-3.5">
            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center font-semibold">
                {error}
              </div>
            )}

            <div>
              <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">Full Name</label>
              <input 
                type="text" 
                required 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                placeholder="Juan Dela Cruz" 
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:border-amber-500 focus:outline-none transition" 
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">Corporate Email</label>
              <input 
                type="email" 
                required 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                placeholder="juan.delacruz@company.com" 
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:border-amber-500 focus:outline-none transition" 
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">Department</label>
                {departments.length > 0 ? (
                  <select
                    value={departmentName}
                    onChange={(e) => setDepartmentName(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:border-amber-500 focus:outline-none transition"
                  >
                    {departments.map((dept: any) => (
                      <option key={dept.id || dept.name || dept} value={dept.name || dept}>
                        {dept.name || dept}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input 
                    type="text" 
                    required 
                    value={departmentName} 
                    onChange={(e) => setDepartmentName(e.target.value)} 
                    placeholder="Operations" 
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:border-amber-500 focus:outline-none transition" 
                  />
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">Requested Role</label>
                <select
                  value={requestedRole}
                  onChange={(e) => setRequestedRole(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-amber-400 font-bold text-xs focus:border-amber-500 focus:outline-none transition"
                >
                  {requestableRoles.map((role) => (
                    <option key={role} value={role} className="text-white bg-slate-900">
                      {role}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">Password</label>
              <input 
                type="password" 
                required 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="Minimum 8 characters" 
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:border-amber-500 focus:outline-none transition" 
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">Confirm Password</label>
              <input 
                type="password" 
                required 
                value={passwordConfirmation} 
                onChange={(e) => setPasswordConfirmation(e.target.value)} 
                placeholder="Re-enter password" 
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:border-amber-500 focus:outline-none transition" 
              />
            </div>

            <button 
              type="submit" 
              disabled={loading} 
              className="w-full py-3.5 mt-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-black text-xs uppercase tracking-widest transition flex items-center justify-center gap-2 shadow-xl shadow-orange-500/20"
            >
              <UserCheck className="w-4 h-4" /> {loading ? 'Submitting...' : 'Submit Registration Request'}
            </button>
          </form>

        </div>
      </div>

    </div>
  );
}