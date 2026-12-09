import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Home,
  Calendar,
  FileText,
  Pill,
  ArrowRight,
  Stethoscope,
  PhoneCall,
  LogOut,
  User,
  Users,
  Menu,
  X,
  Video,
  Building2,
  AlertTriangle,
  UserPlus,
  FlaskConical,
  Network
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import NotificationBell from '../components/shared/NotificationBell';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pathname = location.pathname;

  // Determine current portal context
  const isAsha = pathname.startsWith('/asha');
  const isDoctor = pathname.startsWith('/doctor');
  const isAdmin = pathname.startsWith('/admin');
  const isPatient = !isAsha && !isDoctor && !isAdmin;

  // Navigation Items per Portal (single dedicated SOS 108 card at bottom of sidebar)
  const patientNavItems = [
    { path: '/patient', label: 'Dashboard', icon: Home },
    { path: '/patient/book', label: 'Book Appointment', icon: Calendar },
    { path: '/patient/records', label: 'Health Records', icon: FileText },
    { path: '/patient/medicines', label: 'Medicine Stock', icon: Pill },
    { path: '/patient/referral', label: 'Referral Status', icon: ArrowRight },
    { path: '/patient/diagnostics', label: 'Lab Diagnostics', icon: FlaskConical },
    { path: '/patient/triage', label: 'Symptom Triage', icon: Stethoscope }
  ];

  const ashaNavItems = [
    { path: '/asha', label: 'Daily Field Tasks', icon: Home },
    { path: '/asha/patients', label: 'Village Registry', icon: Users },
    { path: '/asha/register', label: 'Register Patient', icon: UserPlus },
    { path: '/asha/triage', label: 'Field Teleconsult', icon: Stethoscope }
  ];

  const doctorNavItems = [
    { path: '/doctor', label: 'Consult Queue', icon: Home },
    { path: '/doctor/call', label: 'Video Room', icon: Video },
    { path: '/doctor/patients', label: 'Patient EHR Archive', icon: Users },
    { path: '/doctor/referrals', label: 'Specialist Referrals', icon: ArrowRight },
    { path: '/doctor/diagnostics', label: 'Lab Diagnostics', icon: FlaskConical }
  ];

  const adminNavItems = [
    { path: '/admin', label: 'Overview & Trends', icon: Home },
    { path: '/admin/facilities', label: '36 Facilities Matrix', icon: Building2 },
    { path: '/admin/medicines', label: 'Medicine Supply', icon: Pill },
    { path: '/admin/high-risk', label: 'High-Risk Cohort', icon: AlertTriangle },
    { path: '/admin/interop', label: 'ABDM & FHIR Standards', icon: Network }
  ];

  const navItems = isAsha
    ? ashaNavItems
    : isDoctor
    ? doctorNavItems
    : isAdmin
    ? adminNavItems
    : patientNavItems;

  const getPortalTitle = () => {
    if (isAsha) return { en: 'ASHA Field Worker Portal', color: 'bg-[#2E7D32]' };
    if (isDoctor) return { en: 'Doctor Teleconsultation Portal', color: 'bg-[#1A4B8C]' };
    if (isAdmin) return { en: 'Regional Health Admin Portal', color: 'bg-[#1C2B3A]' };
    return { en: 'Citizen Health Portal', color: 'bg-[#1A4B8C]' };
  };

  const portalInfo = getPortalTitle();

  const isNavActive = (itemPath: string) => {
    const isPortalRoot = ['/patient', '/asha', '/doctor', '/admin'].includes(itemPath);
    if (isPortalRoot) {
      return pathname === itemPath || pathname === `${itemPath}/dashboard`;
    }
    return pathname === itemPath || pathname.startsWith(`${itemPath}/`);
  };

  const fallbackName = isAsha
    ? 'Community Health Worker'
    : isDoctor
    ? 'Medical Officer'
    : isAdmin
    ? 'Health Administrator'
    : 'HealthWay User';

  const fallbackSubtitle = isAsha
    ? 'ASHA Worker · Field Outreach'
    : isDoctor
    ? 'Medical Officer · Primary Health Centre'
    : isAdmin
    ? 'HealthWay Regional Directorate'
    : 'Registered Beneficiary';

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col text-[#1C2B3A]">
      {/* Portal Top Ribbon */}
      <div className={`${portalInfo.color} text-white px-4 sm:px-6 py-3 border-b border-black/15 shadow-xs`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden p-1.5 rounded-lg bg-white/15 text-white cursor-pointer"
              aria-label="Toggle portal menu"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div
              onClick={() => navigate('/')}
              className="flex items-center gap-2.5 cursor-pointer select-none"
            >
              <div className="h-8 w-8 rounded-lg bg-white text-[#1A4B8C] flex items-center justify-center font-black text-sm">
                HW
              </div>
              <div>
                <span className="font-extrabold text-base tracking-tight">HealthWay</span>
                <span className="text-[11px] text-blue-100 block leading-none">{portalInfo.en}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {isPatient && (
              <div className="hidden sm:flex items-center gap-2 bg-black/20 px-3 py-1.5 rounded-lg border border-white/15 text-xs">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-blue-100 font-mono">{user?.abhaId || 'ABHA: HW-24-00000001'}</span>
              </div>
            )}
            {isAsha && (
              <div className="hidden sm:flex items-center gap-2 bg-black/20 px-3 py-1.5 rounded-lg border border-white/15 text-xs">
                <span className="text-blue-100 font-mono">
                  {user ? `${user.username}` : 'ASHA-HW-2024-0847'}
                </span>
              </div>
            )}
            {isDoctor && (
              <div className="hidden sm:flex items-center gap-2 bg-black/20 px-3 py-1.5 rounded-lg border border-white/15 text-xs">
                <span className="text-blue-100 font-mono">
                  {user?.registrationNo || 'MED-2016-08492'}
                </span>
              </div>
            )}
            {isAdmin && (
              <div className="hidden sm:flex items-center gap-2 bg-black/20 px-3 py-1.5 rounded-lg border border-white/15 text-xs">
                <span className="text-blue-100 font-mono">
                  {user?.facility ? 'HW-ADMIN-DESK' : 'HW-ZONE-ADMIN'}
                </span>
              </div>
            )}

            <NotificationBell variant="dark" />

            <button
              type="button"
              onClick={async () => {
                await logout();
                navigate('/login');
              }}
              className="flex items-center gap-1.5 text-xs text-blue-100 hover:text-white bg-black/20 hover:bg-black/30 px-3 py-1.5 rounded-lg transition cursor-pointer"
              title="Log out and return to login"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Log Out</span>
            </button>
          </div>
        </div>
      </div>

      <div className="h-1 bg-[#F57C00]" />

      <div className="max-w-7xl mx-auto w-full flex-1 flex">
        {/* Left Sidebar for Desktop */}
        <aside className="hidden md:flex w-64 bg-white border-r border-[#CFD8DC] p-4 shrink-0 flex-col justify-between">
          <div>
            {/* User Profile Card in Sidebar */}
            <div className="mb-4 pb-3 border-b border-[#CFD8DC]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#E8F0FE] text-[#1A4B8C] flex items-center justify-center font-bold shrink-0">
                  {isAsha ? (
                    <Stethoscope className="w-5 h-5 text-green-700" />
                  ) : isDoctor ? (
                    <Stethoscope className="w-5 h-5 text-[#1A4B8C]" />
                  ) : isAdmin ? (
                    <Building2 className="w-5 h-5 text-[#1C2B3A]" />
                  ) : (
                    <User className="w-5 h-5 text-[#1A4B8C]" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-xs text-[#1C2B3A] truncate">
                    {user ? user.name : fallbackName}
                  </p>
                  <p className="text-[11px] text-[#546E7A] truncate">
                    {user
                      ? user.village
                        ? `${user.village} · ${user.subCentre || user.designation || 'HealthWay'}`
                        : user.designation || user.facility || 'HealthWay Care Network'
                      : fallbackSubtitle}
                  </p>
                </div>
              </div>
            </div>

            {/* Nav links */}
            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isNavActive(item.path);
                return (
                  <button
                    key={item.path}
                    type="button"
                    onClick={() => navigate(item.path)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition text-left cursor-pointer ${
                      active
                        ? 'bg-[#1A4B8C] text-white shadow-xs font-bold'
                        : 'text-[#546E7A] hover:text-[#1C2B3A] hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Dedicated Emergency 108 Card in Sidebar */}
          <div className="mt-8 p-3.5 bg-red-50/70 border border-red-200 rounded-xl text-xs space-y-2">
            <p className="font-bold text-red-900">24/7 Emergency 108</p>
            <p className="text-[11px] text-red-700 leading-relaxed">
              Immediate ambulance dispatch &amp; casualty pre-arrival alert.
            </p>
            <button
              type="button"
              onClick={() => navigate('/patient/emergency')}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs transition cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>SOS 108</span>
            </button>
          </div>
        </aside>

        {/* Mobile Navigation Drawer */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 md:hidden bg-black/60 flex animate-fadeIn">
            <div className="w-64 bg-white p-4 h-full flex flex-col justify-between shadow-xl overflow-y-auto">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#CFD8DC] mb-4">
                  <span className="font-bold text-sm text-[#1C2B3A]">Navigation Menu</span>
                  <button
                    type="button"
                    onClick={() => setSidebarOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-1 rounded-lg hover:bg-slate-100"
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
                <nav className="space-y-1">
                  {navItems.map((item) => {
                    const active = isNavActive(item.path);
                    return (
                      <button
                        key={item.path}
                        type="button"
                        onClick={() => {
                          navigate(item.path);
                          setSidebarOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 min-h-[44px] rounded-xl text-xs font-semibold text-left ${
                          active ? 'bg-[#1A4B8C] text-white font-bold' : 'text-[#546E7A] hover:bg-slate-50'
                        }`}
                      >
                        <item.icon className="w-4 h-4 shrink-0" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </nav>

                <div className="mt-6 p-3 bg-red-50/70 border border-red-200 rounded-xl text-xs space-y-2">
                  <p className="font-bold text-red-900">24/7 Emergency 108</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSidebarOpen(false);
                      navigate('/patient/emergency');
                    }}
                    className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs transition cursor-pointer"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>SOS 108</span>
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSidebarOpen(false);
                  navigate('/');
                }}
                className="w-full mt-4 py-2.5 text-xs font-semibold text-[#546E7A] border border-[#CFD8DC] rounded-xl hover:bg-slate-50 cursor-pointer"
              >
                Return Home
              </button>
            </div>
            <div className="flex-1" onClick={() => setSidebarOpen(false)} />
          </div>
        )}

        {/* Main Workspace Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
