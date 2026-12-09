import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Calendar,
  FileText,
  Pill,
  ArrowRight,
  Clock,
  MapPin,
  CheckCircle2,
  Stethoscope,
  User,
  ChevronRight,
  ShieldCheck,
  Video,
  Tv,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import DashboardLayout from '../../layouts/DashboardLayout';
import { CURRENT_PATIENT, PAST_VISITS } from '../../data/mockData';

export default function PatientDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const referralSteps = [
    { label: 'Referred', done: true },
    { label: 'Reached Hospital', done: true },
    { label: 'Specialist Consult', done: false },
    { label: 'Treatment Complete', done: false },
  ];

  const patientDisplayName = user?.name || CURRENT_PATIENT.nameEn;
  const patientAbha = user?.abhaId || CURRENT_PATIENT.abhaId;
  const patientVillage = user?.village || CURRENT_PATIENT.village;

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-5xl mx-auto">
        {/* 1. PATIENT IDENTITY CARD */}
        <div className="bg-[#1A4B8C] rounded-2xl p-6 text-white shadow-sm relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            {/* Left Info */}
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white shrink-0">
                <User className="w-8 h-8" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                    {patientDisplayName}
                  </h1>
                  <span className="bg-[#F57C00] text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                    Active
                  </span>
                </div>
                <p className="text-blue-200 text-xs font-medium mt-0.5">
                  HealthWay Patient Health Card
                </p>

                <div className="flex flex-wrap gap-2 mt-2.5">
                  {CURRENT_PATIENT.conditions.map((c, i) => (
                    <span
                      key={i}
                      className="bg-white/20 text-white text-xs px-2.5 py-0.5 rounded-full font-medium"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right ABHA Info */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl p-3.5 sm:text-right min-w-[210px]">
              <div className="flex sm:justify-end items-center gap-1.5 text-blue-200 text-xs font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>ABHA DIGITAL HEALTH ID</span>
              </div>
              <p className="font-mono text-sm font-extrabold text-white mt-1">{patientAbha}</p>

              <div className="mt-3 grid grid-cols-2 gap-2 text-center text-xs">
                <div className="bg-white/10 rounded-lg py-1.5 px-2">
                  <p className="text-blue-200 text-[10px] uppercase font-bold">Age</p>
                  <p className="font-bold text-white">{CURRENT_PATIENT.age} Yrs</p>
                </div>
                <div className="bg-white/10 rounded-lg py-1.5 px-2">
                  <p className="text-blue-200 text-[10px] uppercase font-bold">Blood</p>
                  <p className="font-bold text-white">{CURRENT_PATIENT.bloodGroup}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/20 flex flex-wrap items-center justify-between text-xs text-blue-100 gap-2">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-blue-200" />
              <span>
                {patientVillage}, {CURRENT_PATIENT.block}, {CURRENT_PATIENT.district}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-blue-200" />
              <span>Last Visit: {CURRENT_PATIENT.lastVisit}</span>
            </div>
          </div>
        </div>

        {/* 2. UPCOMING APPOINTMENT ALERT */}
        <div className="bg-[#FFF8E1] border border-[#F9A825] rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 bg-[#F57C00] text-white rounded-xl flex items-center justify-center shrink-0 mt-0.5">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#F57C00] uppercase tracking-wide">
                  Upcoming Appointment
                </span>
                <span className="bg-amber-200 text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded">
                  Scheduled
                </span>
              </div>
              <h3 className="font-bold text-[#1C2B3A] text-sm sm:text-base mt-0.5">
                PHC Shirur — Dr. Meera Deshmukh (Antenatal ANC 3)
              </h3>
              <p className="text-xs text-[#546E7A] mt-0.5 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#F57C00]" />
                <span>Tomorrow at 10:30 AM · Token #07</span>
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate('/patient/book')}
            className="text-xs bg-[#F57C00] hover:bg-[#E65100] text-white px-4 py-2 rounded-xl font-bold transition-colors shrink-0"
          >
            View Details
          </button>
        </div>

        {/* 3. QUICK ACTIONS GRID */}
        <div>
          <h3 className="text-sm font-bold text-[#1C2B3A] mb-3 uppercase tracking-wider">
            Quick Services
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            <button
              onClick={() => navigate('/patient/consultation')}
              className="bg-white border-2 border-blue-500/40 rounded-2xl p-4 text-left hover:border-[#1A4B8C] hover:shadow-md transition-all group bg-gradient-to-b from-blue-50/50 to-white"
            >
              <div className="w-10 h-10 rounded-lg bg-[#1A4B8C] text-white flex items-center justify-center mb-3 shadow-sm">
                <Video className="w-5 h-5" />
              </div>
              <p className="font-bold text-sm text-[#1A4B8C]">Teleconsultation</p>
              <p className="text-xs text-[#546E7A] mt-0.5">Live Doctor Call</p>
            </button>

            <button
              onClick={() => navigate('/patient/book')}
              className="bg-white border border-[#CFD8DC] rounded-2xl p-4 text-left hover:border-[#1A4B8C] hover:shadow-sm transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#E8F0FE] text-[#1A4B8C] group-hover:bg-[#1A4B8C] group-hover:text-white flex items-center justify-center mb-3 transition-colors">
                <Calendar className="w-5 h-5" />
              </div>
              <p className="font-bold text-sm text-[#1C2B3A] group-hover:text-[#1A4B8C]">
                Book Appointment
              </p>
              <p className="text-xs text-[#546E7A] mt-0.5">PHC or District Hospital</p>
            </button>

            <button
              onClick={() => navigate('/queue-display')}
              className="bg-white border border-[#CFD8DC] rounded-2xl p-4 text-left hover:border-amber-600 hover:shadow-sm transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white flex items-center justify-center mb-3 transition-colors">
                <Tv className="w-5 h-5" />
              </div>
              <p className="font-bold text-sm text-[#1C2B3A] group-hover:text-amber-700">
                Live Queue TV
              </p>
              <p className="text-xs text-[#546E7A] mt-0.5">Now Serving &amp; Wait Time</p>
            </button>

            <button
              onClick={() => navigate('/patient/records')}
              className="bg-white border border-[#CFD8DC] rounded-2xl p-4 text-left hover:border-[#2E7D32] hover:shadow-sm transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#E8F5E9] text-[#2E7D32] group-hover:bg-[#2E7D32] group-hover:text-white flex items-center justify-center mb-3 transition-colors">
                <FileText className="w-5 h-5" />
              </div>
              <p className="font-bold text-sm text-[#1C2B3A] group-hover:text-[#2E7D32]">
                View Records
              </p>
              <p className="text-xs text-[#546E7A] mt-0.5">Prescriptions &amp; Lab Tests</p>
            </button>

            <button
              onClick={() => navigate('/patient/medicines')}
              className="bg-white border border-[#CFD8DC] rounded-2xl p-4 text-left hover:border-[#F57C00] hover:shadow-sm transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#FFF3E0] text-[#F57C00] group-hover:bg-[#F57C00] group-hover:text-white flex items-center justify-center mb-3 transition-colors">
                <Pill className="w-5 h-5" />
              </div>
              <p className="font-bold text-sm text-[#1C2B3A] group-hover:text-[#F57C00]">
                Medicine Stock
              </p>
              <p className="text-xs text-[#546E7A] mt-0.5">Nearby PHC Inventories</p>
            </button>

            <button
              onClick={() => navigate('/patient/triage')}
              className="bg-white border border-[#CFD8DC] rounded-2xl p-4 text-left hover:border-[#C62828] hover:shadow-sm transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#FFEBEE] text-[#C62828] group-hover:bg-[#C62828] group-hover:text-white flex items-center justify-center mb-3 transition-colors">
                <Stethoscope className="w-5 h-5" />
              </div>
              <p className="font-bold text-sm text-[#1C2B3A] group-hover:text-[#C62828]">
                Symptom Triage
              </p>
              <p className="text-xs text-[#546E7A] mt-0.5">Clinical Severity Assessment</p>
            </button>
          </div>
        </div>

        {/* 4. LIVE REFERRAL STATUS TRACKER */}
        <div className="bg-white border border-[#CFD8DC] rounded-2xl p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#1A4B8C] uppercase tracking-wide">
                  Active Referral Case
                </span>
                <span className="bg-[#E8F0FE] text-[#1A4B8C] text-[10px] font-bold px-2 py-0.5 rounded-full font-mono">
                  REF-HW-9941
                </span>
              </div>
              <h4 className="font-bold text-[#1C2B3A] text-base mt-0.5">
                Central District Hospital — Specialist Obstetric Consultation
              </h4>
              <p className="text-xs text-[#546E7A]">
                Referred by: Sub-Centre Vadgaon (Sunanda Patil, ANM)
              </p>
            </div>

            <button
              onClick={() => navigate('/patient/referral')}
              className="text-xs text-[#1A4B8C] font-semibold hover:underline flex items-center gap-1 self-start sm:self-auto"
            >
              <span>Full Referral Tracker</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Stepper Visualizer */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            {referralSteps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center relative">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs mb-2 transition-colors ${
                    step.done
                      ? 'bg-[#2E7D32] text-white'
                      : 'bg-gray-100 text-gray-400 border border-gray-300'
                  }`}
                >
                  {step.done ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                </div>
                <p className={`text-xs font-bold ${step.done ? 'text-[#1C2B3A]' : 'text-gray-400'}`}>
                  {step.label}
                </p>
                <span className="text-[10px] text-[#546E7A] mt-0.5">
                  {step.done ? 'Completed' : 'Pending'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 5. PAST CLINICAL VISITS */}
        <div className="bg-white border border-[#CFD8DC] rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="font-bold text-[#1C2B3A] text-base">Clinical Visit History</h4>
              <p className="text-xs text-[#546E7A]">
                All consultations recorded in HealthWay Care Network
              </p>
            </div>

            <button
              onClick={() => navigate('/patient/records')}
              className="text-xs text-[#1A4B8C] font-semibold hover:underline inline-flex items-center gap-1"
            >
              <span>View All Records</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {PAST_VISITS.map((visit) => (
              <div
                key={visit.id}
                className="border border-[#CFD8DC] rounded-xl p-4 hover:border-[#1A4B8C] transition-colors bg-[#F5F7FA]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="bg-[#1A4B8C] text-white text-[10px] font-bold px-2 py-0.5 rounded">
                      {visit.facilityType}
                    </span>
                    <span className="font-bold text-xs text-[#1C2B3A]">{visit.facility}</span>
                    <span className="text-xs text-[#546E7A]">· {visit.doctor}</span>
                  </div>
                  <span className="text-xs text-[#546E7A] flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {visit.date}
                  </span>
                </div>

                <p className="text-xs font-semibold text-[#1C2B3A] mb-1">{visit.diagnosis}</p>
                <p className="text-xs text-[#546E7A] mb-2 leading-relaxed">{visit.notes}</p>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-gray-200 text-xs">
                  <span className="bg-emerald-50 text-[#2E7D32] border border-emerald-200 px-2 py-0.5 rounded font-mono text-[11px] inline-flex items-center">
                    <Pill className="w-3 h-3 mr-1 shrink-0" />
                    <span>{visit.prescription}</span>
                  </span>
                  <span className="text-[11px] text-[#546E7A] ml-auto">
                    BP: {visit.vitals.bp} · Weight: {visit.vitals.weight}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
