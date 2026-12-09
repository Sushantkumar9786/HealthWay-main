import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  Users,
  Activity,
  Hospital,
  AlertTriangle,
  ChevronRight,
  Pill,
  ShieldCheck,
  BarChart3,
  Printer,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useAuth } from '../../context/AuthContext';
import DashboardLayout from '../../layouts/DashboardLayout';
import AbdmInteroperabilityModal from '../../components/common/AbdmInteroperabilityModal';
import DistrictDashboard from '../../components/dashboard/DistrictDashboard';
import { ADMIN_TREND_DATA, ADMIN_FACILITIES_METRICS } from '../../data/mockData';

export default function AdminOverview() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isAbdmModalOpen, setIsAbdmModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'overview' | 'command_dashboard'>('overview');

  const adminDisplayName = user?.name || 'Dr. R. K. Chavan';
  const adminFacility = user?.facility || 'HealthWay Regional Directorate';
  const adminDesignation = user?.designation || 'HealthWay · Integrated Rural Health Platform';

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Regional Admin Header */}
        <div className="bg-[#1A4B8C] rounded-2xl p-6 text-white shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center text-white shrink-0">
                <Building2 className="w-8 h-8" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                    Health Administration Dashboard
                  </h1>
                  <span className="bg-[#F57C00] text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                    HealthWay Network
                  </span>
                </div>
                <p className="text-blue-100 text-xs font-medium mt-0.5">{adminDesignation}</p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-blue-200 mt-2">
                  <span>
                    Headquarters: <strong>{adminFacility}</strong>
                  </span>
                  <span className="hidden sm:inline">·</span>
                  <span>
                    Nodal Officer: <strong>{adminDisplayName}</strong>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
              <button
                onClick={() => setIsAbdmModalOpen(true)}
                className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white transition flex items-center gap-1.5"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>ABDM & HMIS Gateway</span>
              </button>

              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white transition flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Export Report</span>
              </button>
            </div>
          </div>
        </div>

        {/* Admin View Switcher: Executive Overview vs Facility Command Center */}
        <div className="flex items-center gap-2 p-1.5 bg-slate-100 rounded-2xl border border-[#CFD8DC]">
          <button
            onClick={() => setViewMode('overview')}
            className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 ${
              viewMode === 'overview'
                ? 'bg-white text-[#1A4B8C] shadow-sm'
                : 'text-[#546E7A] hover:text-[#1C2B3A]'
            }`}
          >
            <BarChart3 className="w-4 h-4 shrink-0" />
            <span>Executive Overview</span>
          </button>

          <button
            onClick={() => setViewMode('command_dashboard')}
            className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 ${
              viewMode === 'command_dashboard'
                ? 'bg-[#1A4B8C] text-white shadow-sm'
                : 'text-[#546E7A] hover:text-[#1C2B3A]'
            }`}
          >
            <Building2 className="w-4 h-4 shrink-0" />
            <span>Facility Command Center</span>
          </button>
        </div>

        {viewMode === 'command_dashboard' ? (
          <DistrictDashboard onExportReport={() => window.print()} />
        ) : (
          <>
            {/* 4 Core KPIs */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-2xl border border-[#CFD8DC] p-5 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-[#546E7A]">
                  <span className="text-xs font-bold uppercase">Active Facilities</span>
                  <Hospital className="w-4 h-4 text-[#1A4B8C]" />
                </div>
                <div className="text-3xl font-black text-[#1C2B3A] font-mono">36</div>
                <p className="text-[11px] text-green-700 font-medium">100% digitally connected</p>
              </div>

              <div className="bg-white rounded-2xl border border-[#CFD8DC] p-5 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-[#546E7A]">
                  <span className="text-xs font-bold uppercase">Today&apos;s Consults</span>
                  <Users className="w-4 h-4 text-[#1A4B8C]" />
                </div>
                <div className="text-3xl font-black text-[#1C2B3A] font-mono">1,248</div>
                <p className="text-[11px] text-blue-700 font-medium">342 live teleconsults included</p>
              </div>

              <div className="bg-white rounded-2xl border border-[#CFD8DC] p-5 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-[#546E7A]">
                  <span className="text-xs font-bold uppercase">Active Referrals</span>
                  <Activity className="w-4 h-4 text-[#F57C00]" />
                </div>
                <div className="text-3xl font-black text-[#F57C00] font-mono">41</div>
                <p className="text-[11px] text-[#546E7A]">34 ambulance transits completed</p>
              </div>

              <div className="bg-white rounded-2xl border border-[#CFD8DC] p-5 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-[#546E7A]">
                  <span className="text-xs font-bold uppercase">Drug Availability</span>
                  <Pill className="w-4 h-4 text-green-600" />
                </div>
                <div className="text-3xl font-black text-green-700 font-mono">94.6%</div>
                <p className="text-[11px] text-[#546E7A]">3 facilities flagged for indent</p>
              </div>
            </div>

            {/* Action Shortcuts (3 Distinct Shortcuts) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={() => navigate('/admin/facilities')}
                className="p-4 rounded-2xl bg-white border border-[#CFD8DC] hover:border-[#1A4B8C] text-left transition shadow-sm flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#E8F0FE] text-[#1A4B8C] flex items-center justify-center group-hover:bg-[#1A4B8C] group-hover:text-white transition">
                    <Hospital className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#1C2B3A]">Facility Matrix</h4>
                    <p className="text-[11px] text-[#546E7A]">Staff attendance &amp; beds</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#546E7A] group-hover:text-[#1A4B8C] transition" />
              </button>

              <button
                onClick={() => navigate('/admin/medicines')}
                className="p-4 rounded-2xl bg-white border border-[#CFD8DC] hover:border-[#1A4B8C] text-left transition shadow-sm flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#E8F0FE] text-[#1A4B8C] flex items-center justify-center group-hover:bg-[#1A4B8C] group-hover:text-white transition">
                    <Pill className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#1C2B3A]">Medicine Supply Chain</h4>
                    <p className="text-[11px] text-[#546E7A]">Stockout early warnings</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#546E7A] group-hover:text-[#1A4B8C] transition" />
              </button>

              <button
                onClick={() => navigate('/admin/high-risk')}
                className="p-4 rounded-2xl bg-white border border-[#CFD8DC] hover:border-[#1A4B8C] text-left transition shadow-sm flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-amber-50 text-[#F57C00] flex items-center justify-center group-hover:bg-[#F57C00] group-hover:text-white transition">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#1C2B3A]">High-Risk Cohort</h4>
                    <p className="text-[11px] text-[#546E7A]">Maternal &amp; chronic disease</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#546E7A] group-hover:text-[#1A4B8C] transition" />
              </button>
            </div>

            {/* Recharts Analytics: Weekly Trends AreaChart */}
            <div className="bg-white rounded-2xl border border-[#CFD8DC] p-6 sm:p-8 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#CFD8DC] pb-4">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#1C2B3A]">
                    Weekly Consultations &amp; Teleconsult Trends
                  </h3>
                  <p className="text-xs sm:text-sm text-[#546E7A]">
                    OPD volume comparison: In-person visits vs Teleconsultations
                  </p>
                </div>

                <div className="flex items-center gap-4 text-xs font-medium">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-[#1A4B8C]" />
                    <span className="text-[#1C2B3A]">Total Consults</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-[#F57C00]" />
                    <span className="text-[#1C2B3A]">Teleconsults</span>
                  </div>
                </div>
              </div>

              <div className="h-72 w-full pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={ADMIN_TREND_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorConsults" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1A4B8C" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#1A4B8C" stopOpacity={0.0} />
                      </linearGradient>
                      <linearGradient id="colorTele" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#F57C00" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#F57C00" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ECEFF1" />
                    <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#546E7A' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#546E7A' }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#FFFFFF',
                        borderRadius: '12px',
                        border: '1px solid #CFD8DC',
                        fontSize: '12px',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="consultations"
                      stroke="#1A4B8C"
                      strokeWidth={2.5}
                      fillOpacity={1}
                      fill="url(#colorConsults)"
                    />
                    <Area
                      type="monotone"
                      dataKey="teleconsult"
                      stroke="#F57C00"
                      strokeWidth={2.5}
                      fillOpacity={1}
                      fill="url(#colorTele)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Facility Operational Matrix Table */}
            <div className="bg-white rounded-2xl border border-[#CFD8DC] shadow-sm overflow-hidden">
              <div className="p-5 bg-[#F5F7FA] border-b border-[#CFD8DC] flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-[#1C2B3A]">
                    PHC &amp; Sub-Centre Operational Status
                  </h3>
                  <p className="text-xs text-[#546E7A]">
                    Staff attendance, medicine stock index, and pending transfers
                  </p>
                </div>
                <button
                  onClick={() => navigate('/admin/facilities')}
                  className="text-xs font-bold text-[#1A4B8C] hover:underline flex items-center gap-1 shrink-0"
                >
                  <span>View All Facilities</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-[#CFD8DC] text-[#546E7A] font-bold uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="py-3 px-4">Facility Name</th>
                      <th className="py-3 px-4">Type</th>
                      <th className="py-3 px-4">Patients Seen</th>
                      <th className="py-3 px-4">Teleconsults</th>
                      <th className="py-3 px-4">Staff Attendance</th>
                      <th className="py-3 px-4">Medicine Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#CFD8DC] text-[#1C2B3A]">
                    {ADMIN_FACILITIES_METRICS.map((fac, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 transition">
                        <td className="py-3.5 px-4 font-bold">{fac.name}</td>
                        <td className="py-3.5 px-4 text-[#546E7A]">{fac.type}</td>
                        <td className="py-3.5 px-4 font-mono font-semibold">{fac.patients}</td>
                        <td className="py-3.5 px-4 font-mono font-semibold text-[#1A4B8C]">
                          {fac.consults}
                        </td>
                        <td className="py-3.5 px-4 font-mono">{fac.staffPresent}</td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                              fac.medicineStatus === 'adequate'
                                ? 'bg-green-50 text-green-700 border border-green-200'
                                : fac.medicineStatus === 'low'
                                  ? 'bg-amber-50 text-amber-800 border border-amber-200'
                                  : 'bg-red-50 text-red-700 border border-red-200'
                            }`}
                          >
                            {fac.medicineStatus}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* ABDM & HMIS Gateway Modal */}
        <AbdmInteroperabilityModal
          isOpen={isAbdmModalOpen}
          onClose={() => setIsAbdmModalOpen(false)}
        />
      </div>
    </DashboardLayout>
  );
}
