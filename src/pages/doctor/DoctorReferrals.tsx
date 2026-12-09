import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Hospital, FlaskConical } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import ReferralTracker from '../../components/referral/ReferralTracker';
import DiagnosticDashboard from '../../components/diagnostic/DiagnosticDashboard';

export default function DoctorReferrals() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'REFERRALS' | 'DIAGNOSTICS'>('REFERRALS');

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Navigation & Mode Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <button
              onClick={() => navigate('/doctor')}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#546E7A] hover:text-[#1A4B8C] transition mb-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Doctor Dashboard</span>
            </button>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1C2B3A]">
              Care Coordination &amp; Referral Network
            </h1>
            <p className="text-xs sm:text-sm text-[#546E7A] mt-0.5">
              Manage tertiary hospital transfers, ambulance dispatch, 7-stage SLAs and digital lab orders
            </p>
          </div>

          {/* Unified Hub Switcher */}
          <div className="flex items-center gap-1.5 bg-slate-200/80 p-1 rounded-xl self-start sm:self-auto overflow-x-auto max-w-full">
            <button
              onClick={() => setActiveTab('REFERRALS')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'REFERRALS'
                  ? 'bg-white text-[#1A4B8C] shadow-sm'
                  : 'text-[#546E7A] hover:text-[#1C2B3A]'
              }`}
            >
              <Hospital className="w-3.5 h-3.5" />
              <span>Referrals</span>
            </button>

            <button
              onClick={() => setActiveTab('DIAGNOSTICS')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'DIAGNOSTICS'
                  ? 'bg-white text-[#1A4B8C] shadow-sm'
                  : 'text-[#546E7A] hover:text-[#1C2B3A]'
              }`}
            >
              <FlaskConical className="w-3.5 h-3.5" />
              <span>Diagnostics</span>
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'REFERRALS' ? (
          <ReferralTracker />
        ) : (
          <DiagnosticDashboard allowOrdering={true} />
        )}
      </div>
    </DashboardLayout>
  );
}
