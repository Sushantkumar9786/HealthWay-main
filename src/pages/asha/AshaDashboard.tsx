import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Clock,
  User,
  Users,
  AlertTriangle,
  Wifi,
  WifiOff,
  UserPlus,
  Stethoscope,
  PhoneCall,
  MapPin,
  Check,
  Video,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import DashboardLayout from '../../layouts/DashboardLayout';
import { ASHA_USER, INITIAL_ASHA_TASKS, AshaTask } from '../../data/mockData';

export default function AshaDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [isOnline, setIsOnline] = useState(true);
  const [tasks, setTasks] = useState<AshaTask[]>(INITIAL_ASHA_TASKS);
  const [filter, setFilter] = useState<'all' | 'pending' | 'high'>('all');

  const completedCount = tasks.filter((t) => t.done).length;
  const pendingCount = tasks.length - completedCount;

  const toggleTask = (id: string) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'pending') return !t.done;
    if (filter === 'high') return t.priority === 'high';
    return true;
  });

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Offline / Online Network Bar */}
        <div
          className={`rounded-xl p-3.5 border flex items-center justify-between transition ${
            isOnline
              ? 'bg-green-50/70 border-green-200 text-green-800'
              : 'bg-amber-50 border-amber-300 text-amber-900'
          }`}
        >
          <div className="flex items-center gap-2.5 text-xs font-semibold">
            {isOnline ? (
              <>
                <Wifi className="w-4 h-4 text-green-600 shrink-0" />
                <span>Online Mode — Real-time synchronization active</span>
              </>
            ) : (
              <>
                <WifiOff className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Offline Mode — Records saved locally; auto-sync upon connectivity</span>
              </>
            )}
          </div>

          <button
            onClick={() => setIsOnline(!isOnline)}
            className="text-[11px] font-bold underline hover:opacity-80 transition shrink-0 ml-2"
          >
            {isOnline ? 'Simulate Offline' : 'Connect Online'}
          </button>
        </div>

        {/* ASHA Profile Card */}
        <div className="bg-[#1A4B8C] rounded-2xl p-6 text-white shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center text-white shrink-0">
                <User className="w-8 h-8" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                    {user?.name || ASHA_USER.nameEn}
                  </h1>
                  <span className="bg-[#F57C00] text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                    ASHA
                  </span>
                </div>
                <p className="text-blue-100 text-xs font-medium mt-0.5">
                  {user?.designation ||
                    'HealthWay Community Health Network · Accredited Social Health Activist'}
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-blue-200 mt-2">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {user?.village || ASHA_USER.village}
                    {user?.subCentre ? ` (${user.subCentre})` : ''}, Block: {ASHA_USER.block},{' '}
                    {ASHA_USER.district}
                  </span>
                  <span>
                    ID:{' '}
                    <strong className="font-mono text-white">
                      {user?.username || ASHA_USER.ashaId}
                    </strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-3 self-stretch sm:self-auto">
              <div className="bg-white/10 rounded-xl p-3 text-center border border-white/10">
                <div className="text-2xl font-black font-mono">{ASHA_USER.patientsCount}</div>
                <div className="text-[10px] text-blue-200 uppercase font-semibold">
                  Patients Tracked
                </div>
              </div>
              <div className="bg-white/10 rounded-xl p-3 text-center border border-white/10">
                <div className="text-2xl font-black font-mono text-amber-300">
                  {ASHA_USER.highRiskCount}
                </div>
                <div className="text-[10px] text-blue-200 uppercase font-semibold">
                  High-Risk Cases
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <button
            onClick={() => navigate('/asha/consultation')}
            className="p-4 rounded-2xl bg-white border-2 border-emerald-500/40 hover:border-emerald-600 text-left transition shadow-sm space-y-2 group bg-gradient-to-b from-emerald-50/40 to-white"
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center transition shadow-sm">
              <Video className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-emerald-900">Doctor Teleconsult</h4>
              <p className="text-[11px] text-emerald-700">Assisted Video/Audio</p>
            </div>
          </button>

          <button
            onClick={() => navigate('/asha/register')}
            className="p-4 rounded-2xl bg-white border border-[#CFD8DC] hover:border-[#1A4B8C] text-left transition shadow-sm space-y-2 group"
          >
            <div className="w-8 h-8 rounded-lg bg-[#E8F0FE] text-[#1A4B8C] flex items-center justify-center group-hover:bg-[#1A4B8C] group-hover:text-white transition">
              <UserPlus className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#1C2B3A]">Register Patient</h4>
              <p className="text-[11px] text-[#546E7A]">Generate ABHA ID</p>
            </div>
          </button>

          <button
            onClick={() => navigate('/asha/patients')}
            className="p-4 rounded-2xl bg-white border border-[#CFD8DC] hover:border-[#1A4B8C] text-left transition shadow-sm space-y-2 group"
          >
            <div className="w-8 h-8 rounded-lg bg-[#E8F0FE] text-[#1A4B8C] flex items-center justify-center group-hover:bg-[#1A4B8C] group-hover:text-white transition">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#1C2B3A]">Village Registry</h4>
              <p className="text-[11px] text-[#546E7A]">127 Patient Records</p>
            </div>
          </button>

          <button
            onClick={() => navigate('/asha/triage')}
            className="p-4 rounded-2xl bg-white border border-[#CFD8DC] hover:border-[#1A4B8C] text-left transition shadow-sm space-y-2 group"
          >
            <div className="w-8 h-8 rounded-lg bg-[#E8F0FE] text-[#1A4B8C] flex items-center justify-center group-hover:bg-[#1A4B8C] group-hover:text-white transition">
              <Stethoscope className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#1C2B3A]">Field Triage &amp; Doctor</h4>
              <p className="text-[11px] text-[#546E7A]">Instant Teleconsult</p>
            </div>
          </button>

          <button
            onClick={() => navigate('/patient/emergency')}
            className="p-4 rounded-2xl bg-red-50 border border-red-200 hover:border-red-400 text-left transition shadow-sm space-y-2 group"
          >
            <div className="w-8 h-8 rounded-lg bg-red-600 text-white flex items-center justify-center">
              <PhoneCall className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-red-900">108 Emergency</h4>
              <p className="text-[11px] text-red-700">1-Tap SOS Dispatch</p>
            </div>
          </button>
        </div>

        {/* Daily Field Tasks Checklist */}
        <div className="bg-white rounded-2xl border border-[#CFD8DC] p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#CFD8DC] pb-4">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold text-[#1C2B3A]">
                  Today&apos;s Field Visits Checklist
                </h3>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#1A4B8C] border border-blue-200">
                  {completedCount} / {tasks.length} Done
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#546E7A] mt-0.5">
                Check off tasks as you complete home visits and record patient vitals
              </p>
            </div>

            {/* Filter buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  filter === 'all' ? 'bg-[#1A4B8C] text-white' : 'text-[#546E7A] hover:bg-slate-100'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter('pending')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  filter === 'pending'
                    ? 'bg-[#1A4B8C] text-white'
                    : 'text-[#546E7A] hover:bg-slate-100'
                }`}
              >
                Pending ({pendingCount})
              </button>
              <button
                onClick={() => setFilter('high')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  filter === 'high'
                    ? 'bg-[#1A4B8C] text-white'
                    : 'text-[#546E7A] hover:bg-slate-100'
                }`}
              >
                High Priority
              </button>
            </div>
          </div>

          {/* Task Items List */}
          <div className="space-y-3">
            {filteredTasks.map((task) => (
              <div
                key={task.id}
                onClick={() => toggleTask(task.id)}
                className={`p-4 rounded-xl border transition cursor-pointer flex items-start justify-between gap-4 ${
                  task.done
                    ? 'bg-slate-50/70 border-slate-200 opacity-60'
                    : task.priority === 'high'
                      ? 'bg-amber-50/30 border-amber-200 hover:border-amber-400'
                      : 'bg-white border-[#CFD8DC] hover:border-[#1A4B8C]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-6 h-6 rounded-lg border flex items-center justify-center mt-0.5 shrink-0 transition ${
                      task.done
                        ? 'bg-green-600 border-green-600 text-white'
                        : 'border-[#CFD8DC] bg-white'
                    }`}
                  >
                    {task.done && <Check className="w-4 h-4" />}
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-xs font-bold ${
                          task.done ? 'line-through text-slate-400' : 'text-[#1C2B3A]'
                        }`}
                      >
                        {task.patientName}
                      </span>
                      <span className="text-[10px] text-[#546E7A] font-mono">
                        ({task.patientId})
                      </span>
                      {task.priority === 'high' && !task.done && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-100 text-red-700">
                          High
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-xs ${
                        task.done ? 'line-through text-slate-400' : 'text-[#546E7A]'
                      }`}
                    >
                      {task.taskEn}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-xs font-medium text-[#546E7A] flex items-center gap-1 justify-end">
                    <Clock className="w-3 h-3" />
                    <span>{task.time}</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase mt-1 inline-block text-[#1A4B8C]">
                    {task.done ? 'Completed' : 'Mark Done'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* High-Risk Surveillance Alert Box */}
        <div className="bg-amber-50 rounded-2xl border border-amber-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F57C00] text-white flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-amber-950">High-Risk Maternal Surveillance</h4>
              <p className="text-xs text-amber-800 mt-0.5">
                Sunita Jadhav (7th month, Hb 10.2) and 3 other patients are due for specialized PHC
                review this week.
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate('/asha/patients')}
            className="px-4 py-2 rounded-xl bg-amber-700 text-white text-xs font-bold hover:bg-amber-800 transition shrink-0"
          >
            View Risk Cohort
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
