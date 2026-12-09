import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Truck } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import StockDashboard from '../../components/medicine/StockDashboard';

export default function MedicineStock() {
  const navigate = useNavigate();

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Navigation Breadcrumb */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <button
              onClick={() => navigate('/admin')}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#546E7A] hover:text-[#1A4B8C] transition mb-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Admin Dashboard</span>
            </button>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1C2B3A]">
              Medicine Inventory &amp; Supply Chain
            </h1>
            <p className="text-xs sm:text-sm text-[#546E7A] mt-0.5">
              Centralized EDL repository, real-time consumption velocity, expiry surveillance, and warehouse indents
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-[#1A4B8C] bg-blue-50 border border-blue-200 px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 shadow-sm">
              <Truck className="w-4 h-4" />
              <span>Central Warehouse Connected</span>
            </span>
          </div>
        </div>

        {/* Integrated Stock Dashboard */}
        <StockDashboard />
      </div>
    </DashboardLayout>
  );
}
