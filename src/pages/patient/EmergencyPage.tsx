import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  PhoneCall,
  MapPin,
  ArrowLeft,
  ShieldAlert,
  Truck,
  CheckCircle2,
  HeartPulse,
  Hospital,
  Radio,
} from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { CURRENT_PATIENT } from '../../data/mockData';
import { EmergencyService, EmergencySosSession } from '../../services/emergencyService';
import { voiceService } from '../../services/voiceService';
import AudioGuidanceButton from '../../components/voice/AudioGuidanceButton';

export default function EmergencyPage() {
  const navigate = useNavigate();

  const [sosSession, setSosSession] = useState<EmergencySosSession | null>(() =>
    EmergencyService.getActiveSosSession()
  );
  const [eta, setEta] = useState(14);
  const [isTriggering, setIsTriggering] = useState(false);
  const [selectedEmergencyType, setSelectedEmergencyType] = useState<
    | 'Severe Trauma / Accident'
    | 'Cardiac Emergency'
    | 'Maternal Labor Crisis'
    | 'Respiratory Distress'
  >('Maternal Labor Crisis');

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined;
    if (sosSession && eta > 1) {
      timer = setInterval(() => {
        setEta((prev) => {
          const next = prev - 1;
          if (next <= 10 && next > 4) {
            setSosSession((s) =>
              s ? { ...s, stage: 'EN_ROUTE', currentEtaMinutes: next } : null
            );
          } else if (next <= 4) {
            setSosSession((s) =>
              s ? { ...s, stage: 'ON_SCENE', currentEtaMinutes: next } : null
            );
          }
          return next;
        });
      }, 3500);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [sosSession, eta]);

  const handleTriggerSOS = async () => {
    setIsTriggering(true);
    try {
      const session = await EmergencyService.triggerSosDispatch({
        patientName: CURRENT_PATIENT.nameEn,
        abhaId: CURRENT_PATIENT.abhaId,
        category: selectedEmergencyType,
      });
      setSosSession(session);
      setEta(session.currentEtaMinutes);

      voiceService.playEmergencySosPrompt('en');
    } catch (e) {
      console.error(e);
    } finally {
      setIsTriggering(false);
    }
  };

  const handleCancelSOS = () => {
    EmergencyService.cancelSosSession();
    setSosSession(null);
    voiceService.stopSpeaking();
  };

  const emergencyContacts = [
    {
      title: '108 Emergency Ambulance',
      number: '108',
      desc: 'Severe accidents, cardiac arrest, maternal labor emergencies',
    },
    {
      title: '102 Maternal & Infant Express',
      number: '102',
      desc: 'Free ambulance transport for expectant mothers and newborns',
    },
    {
      title: '104 Health Advisory Helpline',
      number: '104',
      desc: '24x7 clinical guidance and nurse tele-triage',
    },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Navigation Breadcrumbs & Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => navigate('/patient')}
            className="inline-flex items-center gap-2 text-xs font-bold text-[#546E7A] hover:text-[#1A4B8C] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <AudioGuidanceButton
              textEn="108 Emergency Response Desk. Tap the red button to dispatch an immediate emergency ambulance."
              labelEn="Listen instructions"
              variant="secondary"
            />
            <span className="text-xs font-bold px-3 py-1 bg-red-100 text-red-700 rounded-full border border-red-200">
              24x7 Emergency Response
            </span>
          </div>
        </div>

        {/* SOS Central Dispatch Console */}
        <div className="bg-white rounded-2xl border border-[#CFD8DC] shadow-sm overflow-hidden">
          {/* Header Banner */}
          <div className="p-6 bg-red-600 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                  108 Emergency Response Center
                </h1>
                <p className="text-xs text-red-100 mt-0.5">
                  HealthWay Emergency Services — 24x7 Rapid Ambulance Dispatch
                </p>
              </div>
            </div>

            {sosSession && (
              <span className="bg-white text-red-700 text-xs font-bold px-3.5 py-1.5 rounded-full self-start sm:self-auto animate-pulse flex items-center gap-1.5 shadow-sm">
                <Radio className="w-3.5 h-3.5 text-red-600" />
                <span>Ambulance Dispatched</span>
              </span>
            )}
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            {!sosSession ? (
              <div className="text-center py-4 space-y-6 max-w-lg mx-auto">
                <div className="space-y-2">
                  <h2 className="text-lg sm:text-xl font-bold text-[#1C2B3A]">
                    Require Immediate Emergency Ambulance?
                  </h2>
                  <p className="text-xs text-[#546E7A] leading-relaxed">
                    Tapping the SOS button transmits your GPS beacon to the 108 dispatch desk,
                    reserves a casualty bed, and deploys the nearest ambulance.
                  </p>
                </div>

                {/* Emergency Condition Selection */}
                <div className="space-y-1.5 text-left">
                  <label className="text-[11px] font-bold text-[#546E7A] uppercase tracking-wider block">
                    Select Emergency Condition:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {[
                      'Maternal Labor Crisis',
                      'Cardiac Emergency',
                      'Severe Trauma / Accident',
                      'Respiratory Distress',
                    ].map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() =>
                          setSelectedEmergencyType(item as typeof selectedEmergencyType)
                        }
                        className={`p-2.5 rounded-xl border text-left font-medium transition ${
                          selectedEmergencyType === item
                            ? 'border-red-600 bg-red-50 text-red-900 font-bold ring-1 ring-red-300'
                            : 'border-[#CFD8DC] bg-white text-[#1C2B3A] hover:bg-slate-50'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Big SOS Button */}
                <div className="relative inline-block pt-2">
                  <button
                    onClick={handleTriggerSOS}
                    disabled={isTriggering}
                    className="w-40 h-40 sm:w-44 sm:h-44 rounded-full bg-red-600 hover:bg-red-700 text-white font-black text-2xl flex flex-col items-center justify-center gap-1 shadow-xl hover:shadow-2xl transition transform active:scale-95 border-4 border-red-200 ring-8 ring-red-100 disabled:opacity-50 cursor-pointer"
                  >
                    <HeartPulse className="w-9 h-9 animate-pulse" />
                    <span>SOS 108</span>
                    <span className="text-[11px] font-normal uppercase tracking-wider opacity-90">
                      1-Tap Dispatch
                    </span>
                  </button>
                </div>

                {/* Live GPS Telemetry Beacon Box */}
                <div className="p-4 bg-slate-50 rounded-2xl border border-[#CFD8DC] text-xs text-left space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-bold text-[#1C2B3A]">
                      <MapPin className="w-4 h-4 text-red-600 shrink-0" />
                      <span>Live GPS Geolocation Beacon:</span>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      Accuracy: ±8.5m
                    </span>
                  </div>
                  <p className="text-[#546E7A] text-[11px] pl-6 font-mono">
                    {CURRENT_PATIENT.village}, Block {CURRENT_PATIENT.block},{' '}
                    {CURRENT_PATIENT.district} · Lat: 18.6534° N, Long: 74.1352° E
                  </p>
                </div>
              </div>
            ) : (
              /* Active 108 Dispatch & Hospital Pre-Arrival Tracking Screen */
              <div className="space-y-6">
                {/* ETA Banner */}
                <div className="bg-red-50 border-2 border-red-300 rounded-2xl p-6 text-center space-y-2 relative overflow-hidden">
                  <div className="text-xs font-bold uppercase tracking-widest text-red-700 flex items-center justify-center gap-2">
                    <Radio className="w-4 h-4 animate-ping text-red-600" />
                    <span>Live Estimated Time of Arrival</span>
                  </div>

                  <div className="text-5xl sm:text-6xl font-black text-red-700 font-mono tracking-tight">
                    {eta} <span className="text-xl font-bold text-red-900">Mins</span>
                  </div>

                  <p className="text-xs text-red-800 font-medium">
                    BLS Ambulance {sosSession.ambulance.vehicleId} dispatched and en route via
                    Highway Bypass Road.
                  </p>
                </div>

                {/* Pre-Arrival Hospital Casualty Desk Notice */}
                <div className="p-4 sm:p-5 bg-blue-50 border border-blue-200 rounded-2xl space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-bold text-sm text-[#1A4B8C]">
                      <Hospital className="w-4 h-4 text-[#1A4B8C]" />
                      <span>Hospital Pre-Arrival Casualty Desk Notified</span>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                      Bed Reserved · Trauma Level 1
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-700 pt-1">
                    <div>
                      <span className="text-[10px] text-slate-500 block">Facility:</span>
                      <span className="font-bold text-[#1C2B3A]">
                        {sosSession.preArrivalAlert.destinationHospitalEn}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block">Casualty Helpline:</span>
                      <span className="font-bold font-mono text-[#1A4B8C]">
                        {sosSession.preArrivalAlert.casualtyDeskPhone}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block">Priority Token:</span>
                      <span className="font-bold font-mono text-red-700">
                        {sosSession.codeRedTriageToken}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Vehicle, Crew & Equipment Telemetry Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Ambulance Details */}
                  <div className="p-5 bg-white rounded-2xl border border-[#CFD8DC] shadow-sm space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                      <div className="flex items-center gap-2 font-bold text-xs text-[#1C2B3A]">
                        <Truck className="w-4 h-4 text-red-600" />
                        <span>Ambulance Details</span>
                      </div>
                      <span className="font-mono text-xs font-bold text-red-700 bg-red-50 px-2 py-0.5 rounded border border-red-200">
                        {sosSession.ambulance.vehicleId}
                      </span>
                    </div>

                    <div className="text-xs space-y-2">
                      <div className="flex justify-between">
                        <span className="text-[#546E7A]">Type:</span>
                        <span className="font-semibold text-[#1C2B3A]">
                          {sosSession.ambulance.vehicleType}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#546E7A]">Driver:</span>
                        <span className="font-semibold text-[#1C2B3A]">
                          {sosSession.ambulance.driverName}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#546E7A]">EMT Paramedic:</span>
                        <span className="font-semibold text-[#1C2B3A]">
                          {sosSession.ambulance.paramedicName}
                        </span>
                      </div>
                    </div>

                    <a
                      href={`tel:${sosSession.ambulance.driverPhone}`}
                      className="w-full py-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 font-bold text-xs flex items-center justify-center gap-2 transition"
                    >
                      <PhoneCall className="w-4 h-4" />
                      <span>Call Ambulance Driver</span>
                    </a>
                  </div>

                  {/* Life Support Equipment Status */}
                  <div className="p-5 bg-white rounded-2xl border border-[#CFD8DC] shadow-sm space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                      <div className="flex items-center gap-2 font-bold text-xs text-[#1C2B3A]">
                        <HeartPulse className="w-4 h-4 text-emerald-600" />
                        <span>Life Support Equipment</span>
                      </div>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        100% Ready
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="font-medium text-[#1C2B3A]">Oxygen 100%</span>
                      </div>
                      <div className="p-2 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="font-medium text-[#1C2B3A]">AED Unit</span>
                      </div>
                      <div className="p-2 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="font-medium text-[#1C2B3A]">Delivery Kit</span>
                      </div>
                      <div className="p-2 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="font-medium text-[#1C2B3A]">Nebulizer</span>
                      </div>
                    </div>

                    <div className="pt-1">
                      <button
                        onClick={handleCancelSOS}
                        className="w-full py-2.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-[#546E7A] hover:text-[#1C2B3A] font-semibold text-xs transition"
                      >
                        Cancel Emergency Request
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Emergency Helplines Direct Cards */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#546E7A]">
            Emergency Helplines
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {emergencyContacts.map((contact, idx) => (
              <div
                key={idx}
                className="bg-white p-5 rounded-2xl border border-[#CFD8DC] shadow-sm hover:border-red-500 hover:shadow-md transition space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-sm text-[#1C2B3A]">{contact.title}</span>
                    <div className="w-8 h-8 rounded-full bg-red-50 text-red-600 flex items-center justify-center font-black text-xs shrink-0">
                      {contact.number}
                    </div>
                  </div>
                  <p className="text-xs text-[#546E7A] leading-relaxed">{contact.desc}</p>
                </div>

                <a
                  href={`tel:${contact.number}`}
                  className="w-full py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs flex items-center justify-center gap-1.5 transition"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Call {contact.number} Direct</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
