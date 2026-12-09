import React from 'react';
import { WifiOff, Signal } from 'lucide-react';
import { useOffline } from '../../hooks/useOffline';

interface OfflineNoticeProps {
  formName?: string;
}

export default function OfflineNotice({ formName = 'Record' }: OfflineNoticeProps) {
  const { isOnline, connectionQuality } = useOffline();

  if (isOnline && connectionQuality !== 'poor' && connectionQuality !== 'very-poor') {
    return null;
  }

  const isDegraded = isOnline && (connectionQuality === 'poor' || connectionQuality === 'very-poor');

  return (
    <div
      className={`p-4 rounded-2xl border mb-4 flex items-start gap-3.5 text-xs ${
        isDegraded
          ? 'bg-amber-50 border-amber-200 text-amber-900'
          : 'bg-rose-50 border-rose-200 text-rose-900'
      }`}
    >
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
          isDegraded ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'
        }`}
      >
        {isDegraded ? <Signal className="w-5 h-5" /> : <WifiOff className="w-5 h-5" />}
      </div>

      <div className="flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-bold text-xs uppercase tracking-wider">
            {isDegraded ? 'Low-Bandwidth Connection' : 'Offline Operations Active'}
          </span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/70 border border-current">
            IndexedDB Mode
          </span>
        </div>

        <p className="mt-1 text-[11px] leading-relaxed">
          {isDegraded
            ? 'Connection is degraded. Form inputs are buffered in local IndexedDB for background sync.'
            : `You are currently offline. You can safely complete and submit this ${formName} — records are preserved locally and will sync automatically when you reconnect.`}
        </p>
      </div>
    </div>
  );
}
