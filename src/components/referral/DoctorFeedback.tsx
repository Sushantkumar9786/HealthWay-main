import React, { useState } from 'react';
import { 
  FileCheck2, 
  Stethoscope, 
  Hospital, 
  CheckCircle2, 
  X, 
  Send, 
  Calendar, 
  ShieldCheck, 
  UserCheck 
} from 'lucide-react';
import { ReferralItem, DoctorFeedbackData, referralService } from '../../services/referralService';

interface DoctorFeedbackProps {
  referral: ReferralItem;
  isOpen?: boolean;
  onClose: () => void;
  onFeedbackSaved: (updatedReferral: ReferralItem) => void;
}

export default function DoctorFeedback({
  referral,
  isOpen = true,
  onClose,
  onFeedbackSaved
}: DoctorFeedbackProps) {
  const [receivingDoctorName, setReceivingDoctorName] = useState(
    referral.feedback?.receivingDoctorName || 'Dr. Anita Joshi (MD, DGO)'
  );
  const [receivingHospital, setReceivingHospital] = useState(
    referral.feedback?.receivingHospital || referral.targetHospitalNameEn
  );
  const [specialty, setSpecialty] = useState(
    referral.feedback?.specialty || referral.departmentEn
  );
  const [outcomeStatus, setOutcomeStatus] = useState<DoctorFeedbackData['outcomeStatus']>(
    referral.feedback?.outcomeStatus || 'OPD_TREATED'
  );
  const [finalDiagnosisEn, setFinalDiagnosisEn] = useState(
    referral.feedback?.finalDiagnosisEn || ''
  );
  const [treatmentSummaryEn, setTreatmentSummaryEn] = useState(
    referral.feedback?.treatmentSummaryEn || ''
  );
  const [counterReferralAdviceEn, setCounterReferralAdviceEn] = useState(
    referral.feedback?.counterReferralAdviceEn || ''
  );
  const [followUpDate, setFollowUpDate] = useState(
    referral.feedback?.followUpDate || 'In 15 Days (Bi-weekly check)'
  );

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const dEn = finalDiagnosisEn.trim() || 'Investigation completed, patient hemodynamically stable.';
    const tEn = treatmentSummaryEn.trim() || 'Specialist consultation completed and prescription calibrated.';
    const cEn = counterReferralAdviceEn.trim() || 'Continue regular antenatal/medical follow-up at primary health centre.';

    const updated = referralService.addDoctorFeedback(referral.id, {
      receivingDoctorName,
      receivingHospital,
      specialty,
      outcomeStatus,
      finalDiagnosisEn: dEn,
      treatmentSummaryEn: tEn,
      counterReferralAdviceEn: cEn,
      followUpDate,
    });

    if (updated) {
      onFeedbackSaved(updated);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-xl w-full border border-[#CFD8DC] shadow-2xl overflow-hidden flex flex-col my-auto max-h-[90vh]">
        
        {/* Header */}
        <div className="p-4 sm:p-5 bg-[#1C2B3A] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-emerald-400">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base">
                Receiving Doctor Feedback & Counter-Referral
              </h3>
              <p className="text-[11px] text-slate-300">
                {`Referral Case ID: ${referral.id}`}
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/20 text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Case Context Pill */}
        <div className="bg-slate-100 px-5 py-2.5 border-b border-[#CFD8DC] text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[#1C2B3A]">
          <div>
            <span className="text-[#546E7A]">Patient: </span>
            <strong>{referral.patientNameEn}</strong> (ABHA: {referral.abhaId})
          </div>
          <div className="text-[11px] text-[#546E7A]">
            <span>Origin: </span>
            <span className="font-semibold text-[#1A4B8C]">{referral.referringFacilityEn}</span>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-4 text-xs">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-[#1C2B3A] mb-1">
                Receiving Doctor Name
              </label>
              <input
                type="text"
                required
                value={receivingDoctorName}
                onChange={(e) => setReceivingDoctorName(e.target.value)}
                className="w-full p-2.5 border border-[#CFD8DC] rounded-xl text-xs"
              />
            </div>

            <div>
              <label className="block font-bold text-[#1C2B3A] mb-1">
                Clinical Outcome Status
              </label>
              <select
                value={outcomeStatus}
                onChange={(e) => setOutcomeStatus(e.target.value as any)}
                className="w-full p-2.5 border border-[#CFD8DC] rounded-xl bg-white text-xs font-semibold"
              >
                <option value="OPD_TREATED">OPD Treated & Advised</option>
                <option value="ADMITTED">Admitted to In-Patient</option>
                <option value="DISCHARGED">Discharged Stabilized</option>
                <option value="TRANSFERRED">Higher Tertiary Transfer</option>
              </select>
            </div>
          </div>

          {/* Final Diagnosis */}
          <div>
            <label className="block font-bold text-[#1C2B3A] mb-1">
              Final Specialist Diagnosis *
            </label>
            <input
              type="text"
              required
              value={finalDiagnosisEn}
              onChange={(e) => setFinalDiagnosisEn(e.target.value)}
              placeholder="e.g., Moderate Anemia / Mild Fetal Growth Restriction (FGR Type 1)"
              className="w-full p-2.5 border border-[#CFD8DC] rounded-xl text-xs"
            />
          </div>

          {/* Treatment Summary */}
          <div>
            <label className="block font-bold text-[#1C2B3A] mb-1">
              Treatment & Interventions Performed
            </label>
            <textarea
              rows={2}
              value={treatmentSummaryEn}
              onChange={(e) => setTreatmentSummaryEn(e.target.value)}
              placeholder="e.g., Doppler ultrasound completed (normal umbilical flow). 1 unit IV Iron Sucrose administered..."
              className="w-full p-2.5 border border-[#CFD8DC] rounded-xl text-xs"
            />
          </div>

          {/* Counter-referral Advice */}
          <div>
            <label className="block font-bold text-[#1C2B3A] mb-1">
              Counter-Referral Advice to PHC Doctor
            </label>
            <textarea
              rows={2}
              value={counterReferralAdviceEn}
              onChange={(e) => setCounterReferralAdviceEn(e.target.value)}
              placeholder="e.g., Weekly weight and BP check at PHC. Repeat anomaly USG at 32 weeks."
              className="w-full p-2.5 border border-[#CFD8DC] rounded-xl text-xs"
            />
          </div>

          {/* Follow-up timeline */}
          <div>
            <label className="block font-bold text-[#1C2B3A] mb-1">
              Next Follow-up Timeline
            </label>
            <input
              type="text"
              value={followUpDate}
              onChange={(e) => setFollowUpDate(e.target.value)}
              className="w-full p-2.5 border border-[#CFD8DC] rounded-xl text-xs"
            />
          </div>

          {/* Closed-loop Assurance */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-start gap-2 text-xs text-emerald-950">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block">
                Closed-Loop Care Coordination
              </span>
              <p className="text-[11px] text-emerald-800 mt-0.5">
                This clinical feedback directly synchronizes back to the originating PHC doctor and patient ABHA record.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#CFD8DC] text-xs font-bold text-slate-600 hover:bg-slate-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs"
            >
              <FileCheck2 className="w-3.5 h-3.5" />
              <span>Submit Counter-Referral</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
