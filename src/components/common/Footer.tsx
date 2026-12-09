import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, PhoneCall } from 'lucide-react';

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bg-[#1C2B3A] text-white pt-16 pb-12 border-t border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Col 1 & 2: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#1A4B8C] text-white flex items-center justify-center font-black text-lg shadow-xs">
                HW
              </div>
              <div>
                <span className="text-xl font-extrabold text-white tracking-tight">HealthWay</span>
                <p className="text-[10px] text-blue-200 tracking-wider uppercase">
                  A Healthier Tomorrow, Together
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed pr-4">
              HealthWay Healthcare Platform — integrated digital health access connecting rural
              patients, frontline ASHA workers, medical officers, and regional care networks.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-[11px] text-slate-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>ABDM &amp; HL7 FHIR R4 Compliant Architecture</span>
            </div>
          </div>

          {/* Col 3: Portal Links */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
              Healthcare Portals
            </h4>
            <ul className="space-y-2 text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/patient')}
                  className="hover:text-white transition text-left cursor-pointer"
                >
                  Patient Portal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/asha')}
                  className="hover:text-white transition text-left cursor-pointer"
                >
                  ASHA Worker Portal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/doctor')}
                  className="hover:text-white transition text-left cursor-pointer"
                >
                  Doctor Teleconsult
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/admin')}
                  className="hover:text-white transition text-left cursor-pointer"
                >
                  Regional Admin Dashboard
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Clinical Programs */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
              Clinical Programs
            </h4>
            <ul className="space-y-2 text-slate-300">
              <li>Safe Motherhood &amp; ANC (PMSMA)</li>
              <li>Tuberculosis Elimination (NTEP)</li>
              <li>Non-Communicable Diseases (NP-NCD)</li>
              <li>Universal Immunization (IMI)</li>
              <li>Maternal &amp; Child Care (JSSK)</li>
            </ul>
          </div>

          {/* Col 5: Emergency Helplines */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
              Emergency Helplines
            </h4>
            <div className="space-y-2">
              <a
                href="tel:108"
                className="flex items-center justify-between p-2 rounded-lg bg-red-900/40 border border-red-700/50 hover:bg-red-900/70 transition"
              >
                <div>
                  <div className="font-bold text-white">108 Emergency</div>
                  <div className="text-[10px] text-red-200">24/7 Free Ambulance</div>
                </div>
                <PhoneCall className="w-4 h-4 text-red-400" />
              </a>

              <a
                href="tel:102"
                className="flex items-center justify-between p-2 rounded-lg bg-slate-800 border border-slate-700 hover:bg-slate-700 transition"
              >
                <div>
                  <div className="font-bold text-white">102 Maternal Transit</div>
                  <div className="text-[10px] text-slate-300">Mother &amp; Infant Care</div>
                </div>
                <PhoneCall className="w-4 h-4 text-blue-400" />
              </a>

              <a
                href="tel:104"
                className="flex items-center justify-between p-2 rounded-lg bg-slate-800 border border-slate-700 hover:bg-slate-700 transition"
              >
                <div>
                  <div className="font-bold text-white">104 Health Helpline</div>
                  <div className="text-[10px] text-slate-300">24/7 Medical Advice</div>
                </div>
                <PhoneCall className="w-4 h-4 text-emerald-400" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <p>© 2026 HealthWay Healthcare Platform. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Security Audited</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
