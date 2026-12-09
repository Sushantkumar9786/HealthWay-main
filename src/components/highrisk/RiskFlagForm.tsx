import React, { useState } from 'react';
import { 
  ShieldAlert, 
  User, 
  Activity, 
  Calendar, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  HeartPulse, 
  Baby, 
  AlertTriangle,
  Building2,
  PhoneCall
} from 'lucide-react';
import { 
  RiskEngineService, 
  ClinicalRiskCategory, 
  HighRiskPatient 
} from '../../services/riskEngine';

interface RiskFlagFormProps {
  onSuccess?: (patient: HighRiskPatient) => void;
  onCancel?: () => void;
}

export default function RiskFlagForm({ onSuccess, onCancel }: RiskFlagFormProps) {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [validationError, setValidationError] = useState<string | null>(null);

  // Step 1: Demographics
  const [nameEn, setNameEn] = useState('');
  const [age, setAge] = useState<number>(28);
  const [gender, setGender] = useState<'Female' | 'Male' | 'Other'>('Female');
  const [phone, setPhone] = useState('9822304912');
  const [village, setVillage] = useState('Vadgaon');
  const [abhaId, setAbhaId] = useState(`HW-24-${Math.floor(10000000 + Math.random() * 90000000)}`);

  // Step 2: Risk Classification
  const [category, setCategory] = useState<ClinicalRiskCategory>('PREGNANT');
  const [severity, setSeverity] = useState<'MODERATE' | 'HIGH' | 'CRITICAL'>('HIGH');
  const [riskFactorTextEn, setRiskFactorTextEn] = useState('');
  const [dangerSignTextEn, setDangerSignTextEn] = useState('');
  const [bp, setBp] = useState('134/88');
  const [sugar, setSugar] = useState('');
  const [hb, setHb] = useState('10.2');
  const [weight, setWeight] = useState('56');
  const [muac] = useState('');

  // Step 3: Assignment & Care Plan
  const [assignedAshaName, setAssignedAshaName] = useState('Suman Tai Patil');
  const [assignedAshaPhone, setAssignedAshaPhone] = useState('9423180912');
  const [assignedPhcName, setAssignedPhcName] = useState('Shirur Primary Health Centre');
  const [assignedDoctorName, setAssignedDoctorName] = useState('Dr. Meera Deshmukh (Medical Officer)');
  const [followUpDays, setFollowUpDays] = useState<number>(7);
  const [nextDate, setNextDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 7);
    return d.toISOString().split('T')[0];
  });

  const categoriesList: { id: ClinicalRiskCategory; en: string }[] = [
    { id: 'PREGNANT', en: 'Maternal ANC' },
    { id: 'NEWBORN', en: 'High-Risk Infant' },
    { id: 'DIABETES', en: 'Diabetes' },
    { id: 'HYPERTENSION', en: 'Hypertension' },
    { id: 'TUBERCULOSIS', en: 'Tuberculosis' },
    { id: 'MENTAL_HEALTH', en: 'Mental Health' },
    { id: 'MALNUTRITION', en: 'Malnutrition' },
  ];

  const handleNext = () => {
    setValidationError(null);
    if (currentStep === 1) {
      if (!nameEn.trim()) {
        setValidationError('Please enter patient name before continuing.');
        return;
      }
      setCurrentStep(2);
    } else if (currentStep === 2) {
      setCurrentStep(3);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const catObj = categoriesList.find(c => c.id === category);

    const newPt = RiskEngineService.flagNewPatient({
      abhaId,
      nameEn: nameEn.trim(),
      age: Number(age),
      gender,
      phone,
      village,
      block: 'Shirur',
      district: 'Central District',
      category,
      categoryLabelEn: catObj?.en || 'High-Risk',
      severity,
      clinicalRiskFactorsEn: riskFactorTextEn ? [riskFactorTextEn] : ['High clinical risk verified during OPD'],
      dangerSignsEn: dangerSignTextEn ? [dangerSignTextEn] : ['Monitor daily symptoms'],
      assignedAshaName,
      assignedAshaPhone,
      assignedPhcName,
      assignedDoctorName,
      registrationDate: new Date().toISOString().split('T')[0],
      lastVisitDate: new Date().toISOString().split('T')[0],
      nextFollowUpDate: nextDate,
      adherencePercentage: 100,
      status: 'ACTIVE',
      vitalsSnapshot: {
        bp: bp ? `${bp} mmHg` : undefined,
        bloodSugar: sugar ? `${sugar} mg/dL` : undefined,
        hb: hb ? `${hb} g/dL` : undefined,
        weight: weight ? `${weight} kg` : undefined,
        muacMm: muac ? Number(muac) : undefined
      }
    });

    if (onSuccess) onSuccess(newPt);
  };

  return (
    <div className="bg-white rounded-2xl border border-[#CFD8DC] p-6 shadow-sm max-w-3xl mx-auto space-y-6">
      
      {/* Wizard Step Progress */}
      <div className="border-b border-[#CFD8DC] pb-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-base font-bold text-[#1C2B3A]">
              Flag New High-Risk Patient
            </h3>
            <p className="text-xs text-[#546E7A] mt-0.5">
              Enroll patient into active surveillance with automated ASHA &amp; PHC follow-up protocols
            </p>
          </div>

          <span className="font-mono text-xs font-bold px-3 py-1 bg-slate-100 text-[#1A4B8C] rounded-lg">
            {`Step ${currentStep} of 3`}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className={`h-1.5 rounded-full transition-all ${currentStep >= 1 ? 'bg-[#1A4B8C]' : 'bg-slate-200'}`} />
          <div className={`h-1.5 rounded-full transition-all ${currentStep >= 2 ? 'bg-[#1A4B8C]' : 'bg-slate-200'}`} />
          <div className={`h-1.5 rounded-full transition-all ${currentStep >= 3 ? 'bg-[#1A4B8C]' : 'bg-slate-200'}`} />
        </div>
      </div>

      {validationError && (
        <div className="p-3 bg-amber-50 border border-amber-300 rounded-xl flex items-center gap-2 text-xs text-amber-900 font-semibold">
          <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
          <span>{validationError}</span>
        </div>
      )}

      {/* Step 1: Patient Demographics */}
      {currentStep === 1 && (
        <div className="space-y-4 animate-fadeIn">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#546E7A]">
            1. Patient Identity &amp; Demographics
          </h4>

          <div>
            <label className="block text-[11px] font-bold uppercase text-[#546E7A] mb-1">
              Patient Full Name
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Mandakini Suresh Shinde"
              value={nameEn}
              onChange={(e) => {
                setNameEn(e.target.value);
                if (validationError) setValidationError(null);
              }}
              className="w-full px-3 py-2 text-xs border border-[#CFD8DC] rounded-xl focus:outline-none focus:border-[#1A4B8C]"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase text-[#546E7A] mb-1">
                Age (Years)
              </label>
              <input
                type="number"
                min={0}
                max={110}
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs border border-[#CFD8DC] rounded-xl font-mono focus:outline-none focus:border-[#1A4B8C]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-[#546E7A] mb-1">
                Gender
              </label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as any)}
                className="w-full px-3 py-2 text-xs border border-[#CFD8DC] rounded-xl bg-white focus:outline-none focus:border-[#1A4B8C]"
              >
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-[#546E7A] mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[#CFD8DC] rounded-xl font-mono focus:outline-none focus:border-[#1A4B8C]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase text-[#546E7A] mb-1">
                Village
              </label>
              <input
                type="text"
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[#CFD8DC] rounded-xl focus:outline-none focus:border-[#1A4B8C]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-[#546E7A] mb-1">
                ABHA ID
              </label>
              <input
                type="text"
                value={abhaId}
                onChange={(e) => setAbhaId(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[#CFD8DC] rounded-xl font-mono focus:outline-none focus:border-[#1A4B8C]"
              />
            </div>
          </div>

        </div>
      )}

      {/* Step 2: Clinical Risk Classification */}
      {currentStep === 2 && (
        <div className="space-y-4 animate-fadeIn">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#546E7A]">
            2. Clinical Risk Cohort &amp; Severity
          </h4>

          <div>
            <label className="block text-[11px] font-bold uppercase text-[#546E7A] mb-2">
              Select High-Risk Cohort
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {categoriesList.map(cat => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`p-3 rounded-xl border text-left text-xs font-bold transition flex items-center justify-between ${
                    category === cat.id
                      ? 'bg-[#E8F0FE] border-[#1A4B8C] text-[#1A4B8C] ring-1 ring-[#1A4B8C]'
                      : 'bg-white border-[#CFD8DC] text-[#1C2B3A] hover:bg-slate-50'
                  }`}
                >
                  <span>{cat.en}</span>
                  {category === cat.id && <CheckCircle2 className="w-4 h-4 text-[#1A4B8C]" />}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-[#546E7A] mb-1.5">
              Clinical Severity
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'MODERATE', en: 'Moderate' },
                { id: 'HIGH', en: 'High' },
                { id: 'CRITICAL', en: 'Critical' },
              ].map(sev => (
                <button
                  key={sev.id}
                  type="button"
                  onClick={() => setSeverity(sev.id as any)}
                  className={`py-2 px-3 rounded-xl text-xs font-bold transition border ${
                    severity === sev.id
                      ? sev.id === 'CRITICAL' ? 'bg-red-600 text-white border-red-600' : 'bg-[#1A4B8C] text-white border-[#1A4B8C]'
                      : 'bg-white text-[#546E7A] border-[#CFD8DC] hover:bg-slate-50'
                  }`}
                >
                  {sev.en}
                </button>
              ))}
            </div>
          </div>

          {/* Clinical Risk Factors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase text-[#546E7A] mb-1">
                Primary Clinical Risk Factor
              </label>
              <input
                type="text"
                placeholder="e.g. 7th Month Gestation, Mild Anemia (Hb 10.2)"
                value={riskFactorTextEn}
                onChange={(e) => setRiskFactorTextEn(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[#CFD8DC] rounded-xl focus:outline-none focus:border-[#1A4B8C]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-[#546E7A] mb-1">
                Danger Signs to Monitor
              </label>
              <input
                type="text"
                placeholder="e.g. Severe headache, swelling, blurred vision"
                value={dangerSignTextEn}
                onChange={(e) => setDangerSignTextEn(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[#CFD8DC] rounded-xl focus:outline-none focus:border-[#1A4B8C]"
              />
            </div>
          </div>

          {/* Measured Vitals Row */}
          <div className="p-3 bg-slate-50 rounded-xl border border-[#CFD8DC] space-y-2">
            <span className="text-[10px] font-bold uppercase text-[#546E7A] block">
              Current Vitals Snapshot:
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <div>
                <label className="text-[10px] text-[#78909C] block">BP (mmHg)</label>
                <input
                  type="text"
                  placeholder="130/84"
                  value={bp}
                  onChange={(e) => setBp(e.target.value)}
                  className="w-full p-1.5 text-xs border border-[#CFD8DC] rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="text-[10px] text-[#78909C] block">Blood Sugar</label>
                <input
                  type="text"
                  placeholder="mg/dL"
                  value={sugar}
                  onChange={(e) => setSugar(e.target.value)}
                  className="w-full p-1.5 text-xs border border-[#CFD8DC] rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="text-[10px] text-[#78909C] block">Hb (g/dL)</label>
                <input
                  type="text"
                  placeholder="10.2"
                  value={hb}
                  onChange={(e) => setHb(e.target.value)}
                  className="w-full p-1.5 text-xs border border-[#CFD8DC] rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="text-[10px] text-[#78909C] block">Weight (kg)</label>
                <input
                  type="text"
                  placeholder="56"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full p-1.5 text-xs border border-[#CFD8DC] rounded-lg font-mono"
                />
              </div>
            </div>
          </div>

        </div>
      )}

      {/* Step 3: Assignment & Care Plan */}
      {currentStep === 3 && (
        <div className="space-y-4 animate-fadeIn">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#546E7A]">
            3. ASHA Worker Assignment &amp; Care Plan
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase text-[#546E7A] mb-1">
                Assigned ASHA Worker
              </label>
              <select
                value={assignedAshaName}
                onChange={(e) => {
                  setAssignedAshaName(e.target.value);
                  if (e.target.value.includes('Suman')) setAssignedAshaPhone('9423180912');
                  else if (e.target.value.includes('Chhaya')) setAssignedAshaPhone('9423991200');
                  else setAssignedAshaPhone('9423554411');
                }}
                className="w-full px-3 py-2 text-xs border border-[#CFD8DC] rounded-xl bg-white focus:outline-none focus:border-[#1A4B8C]"
              >
                <option value="Suman Tai Patil">Suman Tai Patil (Vadgaon)</option>
                <option value="Chhaya Shinde">Chhaya Shinde (Takli)</option>
                <option value="Rekha Shinde">Rekha Shinde (Mandavgan)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-[#546E7A] mb-1">
                ASHA Phone
              </label>
              <input
                type="tel"
                value={assignedAshaPhone}
                onChange={(e) => setAssignedAshaPhone(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[#CFD8DC] rounded-xl font-mono focus:outline-none focus:border-[#1A4B8C]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase text-[#546E7A] mb-1">
                Attached Health Center
              </label>
              <input
                type="text"
                value={assignedPhcName}
                onChange={(e) => setAssignedPhcName(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[#CFD8DC] rounded-xl focus:outline-none focus:border-[#1A4B8C]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-[#546E7A] mb-1">
                Attending Medical Officer
              </label>
              <input
                type="text"
                value={assignedDoctorName}
                onChange={(e) => setAssignedDoctorName(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[#CFD8DC] rounded-xl focus:outline-none focus:border-[#1A4B8C]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase text-[#546E7A] mb-1">
                Home Visit Frequency
              </label>
              <select
                value={followUpDays}
                onChange={(e) => {
                  const days = Number(e.target.value);
                  setFollowUpDays(days);
                  const d = new Date();
                  d.setDate(d.getDate() + days);
                  setNextDate(d.toISOString().split('T')[0]);
                }}
                className="w-full px-3 py-2 text-xs border border-[#CFD8DC] rounded-xl bg-white focus:outline-none focus:border-[#1A4B8C]"
              >
                <option value={3}>Every 3 Days (Critical)</option>
                <option value={7}>Weekly (Every 7 Days)</option>
                <option value={14}>Bi-Weekly (Every 14 Days)</option>
                <option value={30}>Monthly (Every 30 Days)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-[#546E7A] mb-1">
                First Follow-Up Date
              </label>
              <input
                type="date"
                required
                value={nextDate}
                onChange={(e) => setNextDate(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[#CFD8DC] rounded-xl focus:outline-none focus:border-[#1A4B8C]"
              />
            </div>
          </div>

          {/* Auto escalation notice */}
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900 flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 text-[#1A4B8C] shrink-0 mt-0.5" />
            <span>
              Escalation Rule: If the visit is missed, automated SMS dispatches to ASHA on Day 1, PHC Medical Officer on Day 3, and Regional Admin on Day 7.
            </span>
          </div>

        </div>
      )}

      {/* Navigation and Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-[#CFD8DC]">
        {currentStep > 1 ? (
          <button
            type="button"
            onClick={() => setCurrentStep((prev) => (prev - 1) as any)}
            className="px-4 py-2 border border-[#CFD8DC] text-xs font-bold text-[#546E7A] hover:bg-slate-50 rounded-xl transition flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Previous</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-[#CFD8DC] text-xs font-bold text-[#546E7A] hover:bg-slate-50 rounded-xl transition"
          >
            Cancel
          </button>
        )}

        {currentStep < 3 ? (
          <button
            type="button"
            onClick={handleNext}
            className="px-5 py-2 bg-[#1A4B8C] hover:bg-[#0D3470] text-white text-xs font-bold rounded-xl shadow-sm transition flex items-center gap-1.5"
          >
            <span>Next Step</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            className="px-5 py-2 bg-green-700 hover:bg-green-800 text-white text-xs font-bold rounded-xl shadow-sm transition flex items-center gap-1.5"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Confirm &amp; Enroll Patient</span>
          </button>
        )}
      </div>

    </div>
  );
}
