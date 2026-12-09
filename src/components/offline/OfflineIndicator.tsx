import React, { useState } from 'react';
import {
  Wifi,
  WifiOff,
  RefreshCw,
  CheckCircle2,
  Database,
  Info
} from 'lucide-react';
import { useOffline } from '../../hooks/useOffline';
import SyncManager from './SyncManager';

export default function OfflineIndicator() {
  const {
    isOnline,
    connectionQuality,
    pendingCount,
    isSyncing,
    isSimulatedOffline,
    setSimulatedOffline,
    forceSync
  } = useOffline();

  const [isManagerOpen, setIsManagerOpen] = useState(false);
  const [justSynced, setJustSynced] = useState(false);

  const handleSync = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await forceSync();
    setJustSynced(true);
    setTimeout(() => setJustSynced(false), 3000);
  };

  const config =
    {
      excellent: {
        label: 'Online · 4G Fast',
        badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
        dot: 'bg-emerald-500'
      },
      good: {
        label: 'Online · 3G/4G Stable',
        badgeBg: 'bg-blue-50 text-[#1A4B8C] border-blue-200',
        dot: 'bg-[#1A4B8C]'
      },
      poor: {
        label: 'Weak Signal · 2G Low Bandwidth',
        badgeBg: 'bg-amber-50 text-amber-800 border-amber-200',
        dot: 'bg-amber-500'
      },
      'very-poor': {
        label: 'Degraded Link · Slow 2G',
        badgeBg: 'bg-orange-50 text-orange-800 border-orange-200',
        dot: 'bg-orange-500'
      },
      offline: {
        label: 'Offline · Local IndexedDB Mode',
        badgeBg: 'bg-rose-50 text-rose-800 border-rose-200',
        dot: 'bg-rose-600'
      },
      unknown: {
        label: 'Checking Link...',
        badgeBg: 'bg-slate-50 text-slate-700 border-slate-200',
        dot: 'bg-slate-400'
      }
    }[connectionQuality] || {
      label: isOnline ? 'Connected' : 'Offline',
      badgeBg: isOnline ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-rose-50 text-rose-800 border-rose-200',
      dot: isOnline ? 'bg-emerald-500' : 'bg-rose-600'
    };

  return (
    <>
      <aside
        role="status"
        aria-label="Network Status Bar"
        className="w-full bg-white border-b border-[#CFD8DC] px-3 sm:px-6 py-1.5 text-xs flex flex-wrap items-center justify-between gap-2 shadow-2xs z-30 relative"
      >
        {/* Left: Connection Status Badge */}
        <div
          onClick={() => setIsManagerOpen(true)}
          className="flex items-center gap-2 cursor-pointer group"
          title="Click to open Sync & Storage Manager"
        >
          <div className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${config.dot} ${isSyncing ? 'animate-ping' : ''}`} />
            <div className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold flex items-center gap-1.5 ${config.badgeBg}`}>
              {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
              <span>{config.label}</span>
            </div>
          </div>

          {!isOnline && (
            <span className="hidden sm:inline text-[11px] text-rose-700 font-semibold">
              (Data preserved locally)
            </span>
          )}
        </div>

        {/* Right: Queued Count, Sync Now, Offline Toggle, Storage Details */}
        <div className="flex items-center gap-2">
          {pendingCount > 0 && (
            <button
              type="button"
              onClick={() => setIsManagerOpen(true)}
              className="px-2.5 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 font-bold text-[11px] flex items-center gap-1 cursor-pointer hover:bg-amber-200 transition"
            >
              <Database className="w-3 h-3 text-amber-700" />
              <span>{pendingCount} queued</span>
            </button>
          )}

          {justSynced && pendingCount === 0 && (
            <span className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Synced</span>
            </span>
          )}

          {isOnline && (
            <button
              type="button"
              onClick={handleSync}
              disabled={isSyncing}
              className="px-2.5 py-1 rounded-lg bg-[#1A4B8C] hover:bg-blue-800 text-white font-bold text-[11px] transition flex items-center gap-1 disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Syncing...' : 'Sync Now'}</span>
            </button>
          )}

          {/* Compact Offline Simulation Toggle */}
          <button
            type="button"
            onClick={() => setSimulatedOffline(!isSimulatedOffline)}
            title={
              isSimulatedOffline
                ? 'Offline simulation active · Click to restore online connection'
                : 'Simulate offline mode for local IndexedDB testing'
            }
            className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold transition flex items-center gap-1 cursor-pointer ${
              isSimulatedOffline
                ? 'bg-amber-50 text-amber-800 border-amber-300 hover:bg-amber-100'
                : 'bg-slate-50 text-[#546E7A] border-[#CFD8DC] hover:bg-slate-100 hover:text-[#1C2B3A]'
            }`}
          >
            {isSimulatedOffline ? (
              <>
                <Wifi className="w-3 h-3 text-amber-700" />
                <span>Go Online</span>
              </>
            ) : (
              <>
                <WifiOff className="w-3 h-3" />
                <span>Test Offline</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsManagerOpen(true)}
            className="p-1 rounded-lg text-[#546E7A] hover:text-[#1A4B8C] hover:bg-slate-100 transition cursor-pointer"
            aria-label="Storage & Sync Details"
            title="Storage & Sync Details"
          >
            <Info className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Sync Manager Modal */}
      <SyncManager isOpen={isManagerOpen} onClose={() => setIsManagerOpen(false)} />
    </>
  );
}
