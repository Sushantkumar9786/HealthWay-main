import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Hospital,
  Stethoscope,
  Users,
  Building2,
  ShieldCheck,
  ArrowRight,
  PhoneCall,
  Activity,
  HeartPulse,
  ChevronRight,
  ChevronDown,
  X,
  Mic,
  Network,
  Calendar
} from 'lucide-react';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import VoiceAssistantModal from '../../components/voice/VoiceAssistantModal';
import { MARQUEE_BIOMARKERS } from '../../data/mockData';

export default function LandingPage() {
  const navigate = useNavigate();

  const [activeTimelineStep, setActiveTimelineStep] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);

  const timelineSteps = [
    {
      step: '01',
      title: 'Doorstep Screening & Vitals',
      desc: 'Frontline ASHA workers screen vitals at rural doorsteps using digital diagnostic kits and triage condition seriousness.'
    },
    {
      step: '02',
      title: 'Instant PHC Teleconsultation',
      desc: 'Sub-Centres connect directly to the PHC Medical Officer via low-latency telemedicine with ASHA worker assistance.'
    },
    {
      step: '03',
      title: 'Digital Rx & Medication Access',
      desc: 'Digitally signed prescriptions synchronize with the local dispensary for immediate collection and live stock visibility.'
    },
    {
      step: '04',
      title: 'Tertiary Referral & 108 Dispatch',
      desc: 'Priority hospital admission and 108 emergency transport tracked end-to-end with closing feedback to the referring PHC.'
    }
  ];

  const healthPrograms = [
    {
      code: 'PMSMA',
      title: 'Safe Motherhood (PMSMA)',
      desc: 'Dedicated specialist antenatal checkups and ultrasound screenings for expectant mothers.'
    },
    {
      code: 'NP-NCD',
      title: 'Chronic Disease Control (NP-NCD)',
      desc: 'Preventive screening for diabetes, hypertension, and chronic risks for adults aged 30+.'
    },
    {
      code: 'NTEP',
      title: 'Tuberculosis Elimination (NTEP)',
      desc: 'Structured DOTS medication adherence tracking and nutritional care support.'
    },
    {
      code: 'IMI 5.0',
      title: 'Universal Immunization (IMI 5.0)',
      desc: 'Comprehensive immunization tracking ensuring timely vaccine coverage for mothers and infants.'
    }
  ];

  const faqs = [
    {
      q: 'What is the HealthWay Healthcare Platform?',
      a: 'HealthWay is an integrated digital healthcare platform connecting rural patients, ASHA workers, PHC Medical Officers, and regional hospitals in one unified care network.'
    },
    {
      q: 'Does the platform function without internet in remote areas?',
      a: 'Yes. The platform features an offline-first architecture backed by IndexedDB. Records are preserved locally and synchronize automatically once connectivity is restored.'
    },
    {
      q: 'How is the ABHA ID generated and linked?',
      a: 'Patients receive a verified 14-digit ABHA Health ID linking prescriptions, diagnostic lab orders, and longitudinal visit histories across facilities.'
    },
    {
      q: 'How does the 108 Emergency Ambulance dispatch work?',
      a: 'Tapping 108 SOS transmits GPS coordinates to the emergency dispatch desk, reserves a casualty bed, and deploys the nearest ambulance unit.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#1C2B3A] flex flex-col">
      {/* 1. Sticky Top Header */}
      <Header onOpenModal={() => setIsModalOpen(true)} />

      {/* 2. HERO SECTION */}
      <section className="relative bg-[#0E356A] text-white pt-8 sm:pt-12 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-[#1A4B8C]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a4b8c15_1px,transparent_1px),linear-gradient(to_bottom,#1a4b8c15_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Mission & Actions */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-blue-100 shadow-xs">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>HealthWay Care Network · Integrated Rural Health</span>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[11px] font-bold">
                  <Network className="w-3 h-3 text-emerald-400" />
                  <span>ABDM Milestone 1, 2 &amp; 3 Certified</span>
                </div>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight leading-[1.15] text-white">
                Integrated Rural Healthcare. <br />
                <span className="text-blue-200">Connected. Anywhere.</span>
              </h1>

              <p className="text-xs sm:text-sm md:text-base text-blue-100/90 leading-relaxed font-normal max-w-2xl">
                Comprehensive digital healthcare connecting rural communities: ASHA-assisted
                teleconsultation, ABHA longitudinal health records, real-time medicine tracking,
                108 emergency escalation, and FHIR/HMIS interoperability.
              </p>

              {/* 2 Primary Hero CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="px-6 py-3 rounded-full bg-white text-[#1A4B8C] text-xs sm:text-sm font-bold hover:bg-blue-50 transition shadow-md flex items-center gap-2 active:scale-95 cursor-pointer"
                >
                  <span>Access Portals</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setIsVoiceModalOpen(true)}
                  className="px-5 py-3 rounded-full bg-blue-900/80 hover:bg-blue-800 text-blue-100 border border-blue-400/40 text-xs sm:text-sm font-bold transition shadow-xs flex items-center gap-2 active:scale-95 cursor-pointer"
                  title="Open Voice Assistant for hands-free navigation"
                >
                  <Mic className="w-4 h-4 text-emerald-300" />
                  <span>Voice Assistant</span>
                </button>
              </div>

              {/* Live Network Metric Badges (4 KPIs) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-white/10 rounded-2xl p-3 sm:p-4 border border-white/15 text-left shadow-xs">
                  <div className="text-xl sm:text-2xl font-black font-mono text-white">36</div>
                  <p className="text-[11px] text-blue-100 font-semibold mt-0.5">Active PHCs</p>
                </div>

                <div className="bg-white/10 rounded-2xl p-3 sm:p-4 border border-white/15 text-left shadow-xs">
                  <div className="text-xl sm:text-2xl font-black font-mono text-blue-200">847</div>
                  <p className="text-[11px] text-blue-100 font-semibold mt-0.5">Total Facilities</p>
                </div>

                <div className="bg-white/10 rounded-2xl p-3 sm:p-4 border border-white/15 text-left shadow-xs">
                  <div className="text-xl sm:text-2xl font-black font-mono text-emerald-300">142K+</div>
                  <p className="text-[11px] text-blue-100 font-semibold mt-0.5">ABHA Patients</p>
                </div>

                <div className="bg-white/10 rounded-2xl p-3 sm:p-4 border border-white/15 text-left shadow-xs">
                  <div className="text-xl sm:text-2xl font-black font-mono text-amber-300">24/7</div>
                  <p className="text-[11px] text-blue-100 font-semibold mt-0.5">108 Dispatch</p>
                </div>
              </div>
            </div>

            {/* Right Column: Live Operational Command Showcase */}
            <div className="lg:col-span-5 w-full">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-5 sm:p-6 shadow-2xl space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-white/15">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
                      <Activity className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white leading-tight">Live Health Operations</h3>
                      <p className="text-[11px] text-blue-200">36 Zones Connected · 24/7 Active</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[10px] font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>LIVE</span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div
                    onClick={() => navigate('/patient/emergency')}
                    className="p-3 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/10 hover:border-red-400/40 transition cursor-pointer flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-red-500/20 text-red-300 flex items-center justify-center shrink-0">
                        <PhoneCall className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white flex items-center gap-1.5 flex-wrap">
                          <span>108 Emergency Dispatch</span>
                          <span className="text-[9px] px-1.5 py-0.5 bg-red-500/30 text-red-200 rounded font-mono font-bold">
                            14m ETA
                          </span>
                        </div>
                        <p className="text-[11px] text-blue-100/70">12 BLS/ALS units on call · 1-Tap GPS</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-blue-300 group-hover:text-white transition group-hover:translate-x-0.5 shrink-0" />
                  </div>

                  <div
                    onClick={() => navigate('/consultation')}
                    className="p-3 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/10 hover:border-emerald-400/40 transition cursor-pointer flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                        <Stethoscope className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white flex items-center gap-1.5 flex-wrap">
                          <span>Doctor Teleconsult Queue</span>
                          <span className="text-[9px] px-1.5 py-0.5 bg-emerald-500/30 text-emerald-200 rounded font-mono font-bold">
                            48 Online
                          </span>
                        </div>
                        <p className="text-[11px] text-blue-100/70">Low-latency HD audio/video · &lt;5m wait</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-blue-300 group-hover:text-white transition group-hover:translate-x-0.5 shrink-0" />
                  </div>

                  <div
                    onClick={() => navigate('/patient/records')}
                    className="p-3 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/10 hover:border-blue-400/40 transition cursor-pointer flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-200 flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white flex items-center gap-1.5 flex-wrap">
                          <span>ABHA Digital Health Record</span>
                          <span className="text-[9px] px-1.5 py-0.5 bg-blue-400/30 text-blue-200 rounded font-mono font-bold">
                            FHIR R4
                          </span>
                        </div>
                        <p className="text-[11px] text-blue-100/70">Instant 14-digit ABHA · NABL verified</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-blue-300 group-hover:text-white transition group-hover:translate-x-0.5 shrink-0" />
                  </div>

                  <div
                    onClick={() => navigate('/patient/medicines')}
                    className="p-3 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/10 hover:border-amber-400/40 transition cursor-pointer flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center shrink-0">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white flex items-center gap-1.5 flex-wrap">
                          <span>PHC Drug Supply Chain</span>
                          <span className="text-[9px] px-1.5 py-0.5 bg-amber-400/30 text-amber-200 rounded font-mono font-bold">
                            98.4% In Stock
                          </span>
                        </div>
                        <p className="text-[11px] text-blue-100/70">Real-time dispensary inventory &amp; tracking</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-blue-300 group-hover:text-white transition group-hover:translate-x-0.5 shrink-0" />
                  </div>
                </div>

                <div className="pt-3 border-t border-white/15 flex items-center justify-between text-[10px] text-blue-200">
                  <div className="flex items-center gap-1.5">
                    <Network className="w-3.5 h-3.5 text-emerald-400" />
                    <span>ABDM Milestone 1, 2, 3</span>
                  </div>
                  <span className="font-mono text-emerald-300">99.98% Uptime</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CONTINUOUS BIOMARKER MARQUEE TICKER (#1C2B3A) */}
      <div className="bg-[#1C2B3A] py-3 text-white overflow-hidden border-y border-slate-700">
        <div className="flex whitespace-nowrap animate-marquee-track gap-8 items-center text-xs">
          {MARQUEE_BIOMARKERS.concat(MARQUEE_BIOMARKERS).map((item, idx) => (
            <div key={idx} className="inline-flex items-center gap-2.5 shrink-0 px-3">
              <Activity className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-semibold text-slate-200">{item.name}:</span>
              <span className="font-mono font-bold text-white bg-slate-800 px-2 py-0.5 rounded border border-slate-600">
                {item.value} {item.unit}
              </span>
              <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 4. FOUR ROLE-BASED PORTALS (bg-white) */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 border-b border-[#CFD8DC]">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1A4B8C] bg-[#E8F0FE] px-3 py-1 rounded-full">
              Dedicated User Portals
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1C2B3A]">
              Tailored for Every Healthcare Stakeholder
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Patient Portal */}
            <div
              onClick={() => navigate('/patient')}
              className="p-6 rounded-2xl border border-[#CFD8DC] hover:border-[#1A4B8C] shadow-sm hover:shadow-md transition cursor-pointer space-y-4 bg-[#F8FAFC]"
            >
              <div className="w-12 h-12 rounded-xl bg-[#E8F0FE] text-[#1A4B8C] flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#1C2B3A]">Citizen Patient Portal</h3>
                <p className="text-xs text-[#546E7A] leading-relaxed mt-2">
                  ABHA health card, appointment booking, lab results, medicine stock, and referral tracker.
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#1A4B8C]">
                <span>Open Portal</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* ASHA Portal */}
            <div
              onClick={() => navigate('/asha')}
              className="p-6 rounded-2xl border border-[#CFD8DC] hover:border-emerald-600 shadow-sm hover:shadow-md transition cursor-pointer space-y-4 bg-[#F8FAFC]"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Stethoscope className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#1C2B3A]">ASHA Field Worker Portal</h3>
                <p className="text-xs text-[#546E7A] leading-relaxed mt-2">
                  Offline field tasks, door-to-door screening, patient onboarding, and assisted doctor consults.
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                <span>Open Portal</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Doctor Portal */}
            <div
              onClick={() => navigate('/doctor')}
              className="p-6 rounded-2xl border border-[#CFD8DC] hover:border-[#F57C00] shadow-sm hover:shadow-md transition cursor-pointer space-y-4 bg-[#F8FAFC]"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-[#F57C00] flex items-center justify-center">
                <HeartPulse className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#1C2B3A]">Doctor Teleconsult Portal</h3>
                <p className="text-xs text-[#546E7A] leading-relaxed mt-2">
                  Live consult queue, digital Rx builder, EHR history access, and specialist referrals.
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#F57C00]">
                <span>Open Portal</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Admin Portal */}
            <div
              onClick={() => navigate('/admin')}
              className="p-6 rounded-2xl border border-[#CFD8DC] hover:border-[#1C2B3A] shadow-sm hover:shadow-md transition cursor-pointer space-y-4 bg-[#F8FAFC]"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-100 text-[#1C2B3A] flex items-center justify-center">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#1C2B3A]">Regional Health Admin</h3>
                <p className="text-xs text-[#546E7A] leading-relaxed mt-2">
                  Live 36-facility operational matrix, high-risk cohorts, drug supply, and performance KPIs.
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#1C2B3A]">
                <span>Open Portal</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE TIMELINE: PATIENT JOURNEY (bg-[#F5F7FA]) */}
      <section className="bg-[#F5F7FA] py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1A4B8C] bg-[#E8F0FE] px-3 py-1 rounded-full">
              Patient Journey
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1C2B3A]">
              Seamless Journey: Village Sub-Centre to Regional Hospital
            </h2>
          </div>

          {/* Stepper Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {timelineSteps.map((step, idx) => {
              const isActive = activeTimelineStep === idx;
              return (
                <button
                  key={step.step}
                  type="button"
                  onClick={() => setActiveTimelineStep(idx)}
                  className={`p-4 rounded-2xl border text-left transition cursor-pointer ${
                    isActive
                      ? 'border-[#1A4B8C] bg-[#E8F0FE]/60 ring-1 ring-[#1A4B8C] shadow-xs'
                      : 'border-[#CFD8DC] bg-white hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`text-xs font-mono font-bold block ${
                      isActive ? 'text-[#1A4B8C]' : 'text-[#546E7A]'
                    }`}
                  >
                    Step {step.step}
                  </span>
                  <h4 className="text-xs font-bold text-[#1C2B3A] mt-1 line-clamp-2">{step.title}</h4>
                </button>
              );
            })}
          </div>

          {/* Active Step Showcase */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#CFD8DC] flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="space-y-3 max-w-xl">
              <div className="inline-block font-mono text-xs font-bold text-[#1A4B8C] bg-[#E8F0FE] px-2.5 py-1 rounded-md">
                STEP {timelineSteps[activeTimelineStep].step}
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#1C2B3A]">
                {timelineSteps[activeTimelineStep].title}
              </h3>
              <p className="text-xs sm:text-sm text-[#546E7A] leading-relaxed">
                {timelineSteps[activeTimelineStep].desc}
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate('/patient/book')}
              className="px-6 py-3 rounded-full bg-[#1A4B8C] text-white text-xs font-bold hover:bg-[#0D3470] transition shadow-sm shrink-0 flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book an Appointment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. HEALTH PROGRAMS DIRECTORY (bg-white) */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 border-y border-[#CFD8DC]">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1A4B8C] bg-[#E8F0FE] px-3 py-1 rounded-full">
              Clinical Care Programs
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1C2B3A]">
              Integrated Public Health Programs
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {healthPrograms.map((prog) => (
              <div
                key={prog.code}
                className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#CFD8DC] shadow-sm space-y-2"
              >
                <span className="text-[10px] font-bold uppercase text-[#1A4B8C] tracking-wider">
                  {prog.code}
                </span>
                <h4 className="text-sm font-bold text-[#1C2B3A]">{prog.title}</h4>
                <p className="text-xs text-[#546E7A] leading-relaxed">{prog.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ ACCORDION (bg-[#F5F7FA]) */}
      <section className="bg-[#F5F7FA] py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1A4B8C] bg-[#E8F0FE] px-3 py-1 rounded-full">
              FAQ
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1C2B3A]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="border border-[#CFD8DC] rounded-2xl bg-white shadow-sm overflow-hidden transition"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-4 text-left flex items-center justify-between gap-3 bg-white hover:bg-slate-50 transition cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-bold text-[#1C2B3A]">{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#546E7A] transition-transform shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 text-xs text-[#546E7A] leading-relaxed border-t border-slate-100 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. PORTAL ACCESS MODAL (Clean 5 Options: Patient, ASHA, Doctor, Admin, Sign In / Register) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full border border-[#CFD8DC] shadow-2xl overflow-hidden animate-fadeIn max-h-[90vh] overflow-y-auto">
            <div className="p-5 bg-[#1A4B8C] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Hospital className="w-5 h-5" />
                <h3 className="font-bold text-sm">Select Healthcare Portal</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg hover:bg-white/20 text-white transition cursor-pointer"
                aria-label="Close portal modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-3">
              <button
                type="button"
                onClick={() => {
                  setIsModalOpen(false);
                  navigate('/patient/login');
                }}
                className="w-full p-3.5 rounded-2xl border border-[#CFD8DC] hover:border-[#1A4B8C] hover:bg-[#E8F0FE]/40 text-left transition flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#E8F0FE] text-[#1A4B8C] flex items-center justify-center shrink-0">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#1C2B3A]">Patient Portal</h4>
                    <p className="text-[11px] text-[#546E7A]">
                      OTP &amp; ABHA login, appointments &amp; medicine check
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#546E7A] group-hover:text-[#1A4B8C]" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsModalOpen(false);
                  navigate('/asha');
                }}
                className="w-full p-3.5 rounded-2xl border border-[#CFD8DC] hover:border-emerald-600 hover:bg-emerald-50/40 text-left transition flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                    <Stethoscope className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#1C2B3A]">ASHA Worker Portal</h4>
                    <p className="text-[11px] text-[#546E7A]">
                      Offline checklists, patient registry &amp; triage
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#546E7A] group-hover:text-emerald-700" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsModalOpen(false);
                  navigate('/doctor');
                }}
                className="w-full p-3.5 rounded-2xl border border-[#CFD8DC] hover:border-[#F57C00] hover:bg-amber-50/40 text-left transition flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-amber-50 text-[#F57C00] flex items-center justify-center shrink-0">
                    <HeartPulse className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#1C2B3A]">Doctor Teleconsultation Portal</h4>
                    <p className="text-[11px] text-[#546E7A]">
                      Live video consult queue &amp; digital prescription
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#546E7A] group-hover:text-[#F57C00]" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsModalOpen(false);
                  navigate('/admin');
                }}
                className="w-full p-3.5 rounded-2xl border border-[#CFD8DC] hover:border-[#1C2B3A] hover:bg-slate-50 text-left transition flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-100 text-[#1C2B3A] flex items-center justify-center shrink-0">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#1C2B3A]">Regional Admin Dashboard</h4>
                    <p className="text-[11px] text-[#546E7A]">
                      Facility matrix, analytics &amp; drug supply
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#546E7A] group-hover:text-[#1C2B3A]" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsModalOpen(false);
                  navigate('/login');
                }}
                className="w-full p-3.5 rounded-2xl bg-[#1A4B8C] text-white text-left transition flex items-center justify-between group cursor-pointer shadow-xs hover:bg-[#0D3470]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white/20 text-white flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Sign In / Register</h4>
                    <p className="text-[11px] text-blue-200">
                      Unified role authentication &amp; account creation
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-blue-200 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Voice Assistant Modal */}
      <VoiceAssistantModal isOpen={isVoiceModalOpen} onClose={() => setIsVoiceModalOpen(false)} />

      <Footer />
    </div>
  );
}
