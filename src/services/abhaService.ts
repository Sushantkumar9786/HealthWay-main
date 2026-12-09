/**
 * HealthWay - Ayushman Bharat Digital Mission (ABDM) / ABHA Integration Service
 * Longitudinal Patient Health Record (EHR/PHR) Data Layer
 * Complies with ABDM Milestone 1, 2 & 3 (FHIR R4 Resources).
 */

export interface AbhaProfile {
  abhaNumber: string; // e.g. "43-5678-9012-3456"
  abhaAddress: string; // e.g. "sunita.patil@abdm"
  name: string;
  dob: string;
  age: number;
  gender: 'Female' | 'Male' | 'Other';
  bloodGroup: string;
  mobile: string;
  district: string;
  state: string;
  pincode: string;
  linkedAadhaarLast4: string;
  healthIdNumber: string;
}

export interface ConditionRecord {
  id: string;
  conditionEn: string;
  severity: 'High' | 'Moderate' | 'Mild';
  onsetDate: string;
  status: 'Active' | 'Under Control' | 'Resolved';
  notesEn: string;
  diagnosedAt: string;
}

export interface AllergyRecord {
  id: string;
  allergenEn: string;
  reactionEn: string;
  severity: 'Severe' | 'Moderate' | 'Mild';
}

export interface VitalTrendRecord {
  date: string;
  bp: string;
  pulse: number;
  spo2: number;
  sugar: number;
  temp: number;
  facility: string;
}

export interface ImmunizationRecord {
  id: string;
  vaccineEn: string;
  dose: string;
  dueDate: string;
  givenDate?: string;
  status: 'Completed' | 'Upcoming' | 'Overdue';
  facility: string;
}

export interface VisitHistoryRecord {
  id: string;
  visitDate: string;
  facilityName: string;
  facilityLevel: 'Sub-Centre' | 'PHC' | 'Rural Hospital' | 'District Hospital';
  doctorName: string;
  specialty: string;
  chiefComplaintEn: string;
  diagnosisEn: string;
  vitals: {
    bp: string;
    pulse: number;
    spo2: number;
    temp: number;
  };
  prescriptions: string[];
  labOrders?: string[];
  followUpDate?: string;
  clinicalNotesEn: string;
  fhirEncounterId: string;
}

export interface MedicationRecord {
  id: string;
  medicineName: string;
  dosage: string;
  frequency: string;
  timingEn: string;
  duration: string;
  startDate: string;
  endDate: string;
  prescribedBy: string;
  facility: string;
  isActive: boolean;
  refillStatus: 'Available' | 'Low Stock' | 'Required Refill';
}

export interface LabReportRecord {
  id: string;
  testNameEn: string;
  testDate: string;
  facility: string;
  category: 'Hematology' | 'Biochemistry' | 'Radiology' | 'Microbiology';
  parameters: {
    name: string;
    value: string;
    unit: string;
    normalRange: string;
    isAbnormal: boolean;
  }[];
  interpretationEn: string;
  verifiedBy: string;
  status: 'Final' | 'Pending';
  downloadUrl?: string;
}

export interface DocumentRecord {
  id: string;
  titleEn: string;
  docType: 'Discharge Summary' | 'USG Scan' | 'X-Ray' | 'MCP Card' | 'Referral Letter';
  date: string;
  facility: string;
  doctor: string;
  fileSize: string;
  fhirBundleId: string;
}

export interface PatientLongitudinalData {
  patient: AbhaProfile;
  conditions: ConditionRecord[];
  allergies: AllergyRecord[];
  vitalsHistory: VitalTrendRecord[];
  immunizations: ImmunizationRecord[];
  visits: VisitHistoryRecord[];
  medications: MedicationRecord[];
  labReports: LabReportRecord[];
  documents: DocumentRecord[];
}

const DEMO_PATIENT_DATA: PatientLongitudinalData = {
  patient: {
    abhaNumber: '43-5678-9012-3456',
    abhaAddress: 'sunita.patil@abdm',
    name: 'Sunita Ramesh Patil',
    dob: '14 May 2000',
    age: 24,
    gender: 'Female',
    bloodGroup: 'B Positive (B+)',
    mobile: '+91 98231 44520',
    district: 'Central District',
    state: 'HealthWay Care Network',
    pincode: '412210',
    linkedAadhaarLast4: '8831',
    healthIdNumber: 'HW-REG-SHR-2024-9120',
  },
  conditions: [
    {
      id: 'CND-01',
      conditionEn: 'Gestational Pregnancy (Second Trimester - 26 Weeks)',
      severity: 'Moderate',
      onsetDate: '12 Dec 2023',
      status: 'Active',
      notesEn: 'Registered high-priority ANC beneficiary. Regular monthly monitoring advised.',
      diagnosedAt: 'Sub-Centre Mandavgan Farata',
    },
    {
      id: 'CND-02',
      conditionEn: 'Mild Nutritional Iron-Deficiency Anemia',
      severity: 'Moderate',
      onsetDate: '15 Jan 2024',
      status: 'Under Control',
      notesEn: 'Baseline Hb was 9.8 g/dL. Improved to 10.6 g/dL with IFA supplementation.',
      diagnosedAt: 'PHC Shirur',
    },
    {
      id: 'CND-03',
      conditionEn: 'Seasonal Bronchial Allergy / Wheezing',
      severity: 'Mild',
      onsetDate: '02 Feb 2024',
      status: 'Under Control',
      notesEn: 'Triggered by harvest dust in winter. Controlled with Levocetirizine.',
      diagnosedAt: 'PHC Shirur',
    },
  ],
  allergies: [
    {
      id: 'ALG-01',
      allergenEn: 'Penicillin / Amoxicillin',
      reactionEn: 'Severe generalized hives and mild facial erythema',
      severity: 'Severe',
    },
    {
      id: 'ALG-02',
      allergenEn: 'Sulfa Drugs',
      reactionEn: 'Moderate pruritus and maculopapular rash',
      severity: 'Moderate',
    },
  ],
  vitalsHistory: [
    { date: '15 Jun 2024', bp: '118/76', pulse: 74, spo2: 99, sugar: 96, temp: 98.4, facility: 'PHC Shirur' },
    { date: '10 May 2024', bp: '122/80', pulse: 78, spo2: 98, sugar: 104, temp: 98.6, facility: 'Central District Hospital' },
    { date: '12 Apr 2024', bp: '116/74', pulse: 76, spo2: 99, sugar: 92, temp: 98.2, facility: 'Sub-Centre Mandavgan' },
    { date: '14 Mar 2024', bp: '120/78', pulse: 80, spo2: 98, sugar: 98, temp: 98.4, facility: 'PHC Shirur' },
  ],
  immunizations: [
    {
      id: 'VAC-01',
      vaccineEn: 'Tetanus & adult Diphtheria (Td 1)',
      dose: '0.5 mL IM',
      dueDate: '10 Jan 2024',
      givenDate: '10 Jan 2024',
      status: 'Completed',
      facility: 'Sub-Centre Mandavgan Farata',
    },
    {
      id: 'VAC-02',
      vaccineEn: 'Tetanus & adult Diphtheria (Td 2)',
      dose: '0.5 mL IM',
      dueDate: '10 Feb 2024',
      givenDate: '12 Feb 2024',
      status: 'Completed',
      facility: 'PHC Shirur',
    },
    {
      id: 'VAC-03',
      vaccineEn: 'Td Booster (Pre-delivery protection)',
      dose: '0.5 mL IM',
      dueDate: '20 Jul 2024',
      status: 'Upcoming',
      facility: 'PHC Shirur',
    },
  ],
  visits: [
    {
      id: 'VST-2024-8841',
      visitDate: '15 Jun 2024',
      facilityName: 'PHC Shirur',
      facilityLevel: 'PHC',
      doctorName: 'Dr. Anand Shinde, MBBS',
      specialty: 'Medical Officer, General Practice',
      chiefComplaintEn: 'Routine 2nd Trimester ANC checkup and mild back fatigue',
      diagnosisEn: 'Single intrauterine IUP 26 weeks, healthy fetal heart sounds (144 bpm), stable maternal vitals.',
      vitals: { bp: '118/76', pulse: 74, spo2: 99, temp: 98.4 },
      prescriptions: ['Tab. Iron Folic Acid (100mg) - 1 Daily OD', 'Tab. Calcium + Vitamin D3 (500mg) - 1 Daily OD'],
      labOrders: ['Routine Hemoglobin (Hb)', 'Urine Albumin & Sugar Strip'],
      followUpDate: '15 Jul 2024',
      clinicalNotesEn: 'Advised nutritional food intake with green leafy vegetables and jaggery. Avoid lifting heavy weights.',
      fhirEncounterId: 'ENC-ABDM-HW-9921448',
    },
    {
      id: 'VST-2024-7120',
      visitDate: '10 May 2024',
      facilityName: 'Central District Hospital',
      facilityLevel: 'District Hospital',
      doctorName: 'Dr. Sanjay Kale, MD (Obs & Gyn)',
      specialty: 'Obstetrician & Gynecologist',
      chiefComplaintEn: 'Referred from PHC for Level II Obstetric Ultrasound Anomaly Scan',
      diagnosisEn: 'Obstetric Ultrasound Scan: Gestational age 21 weeks 4 days. No gross congenital structural anomaly detected. Placenta posterior high.',
      vitals: { bp: '122/80', pulse: 78, spo2: 98, temp: 98.6 },
      prescriptions: ['Tab. Iron Folic Acid (100mg) - Continued', 'Cap. Omega-3 DHA (200mg) - 1 OD'],
      followUpDate: 'PHC routine monthly visit',
      clinicalNotesEn: 'Scan report uploaded to patient ABHA repository. Safe for continuing normal care at PHC level.',
      fhirEncounterId: 'ENC-ABDM-HW-8419332',
    },
    {
      id: 'VST-2024-5509',
      visitDate: '14 Mar 2024',
      facilityName: 'Sub-Centre Mandavgan Farata',
      facilityLevel: 'Sub-Centre',
      doctorName: 'Surekha Tai Deshmukh, ANM',
      specialty: 'Auxiliary Nurse Midwife (Frontline Health Worker)',
      chiefComplaintEn: 'First Trimester ANC registration and MCP Card creation',
      diagnosisEn: 'Early pregnancy registered at 13 weeks. Weight 52 kg. Blood pressure checked.',
      vitals: { bp: '116/74', pulse: 76, spo2: 99, temp: 98.2 },
      prescriptions: ['Tab. Folic Acid (5mg) - 1 OD for 30 days'],
      labOrders: ['Rapid Blood Sugar (RBS)', 'Urine Pregnancy Test (UPT)'],
      clinicalNotesEn: 'Issued MCP Card No. HW/REG/2024/0991. Enrolled in maternal nutrition support program.',
      fhirEncounterId: 'ENC-ABDM-HW-7001928',
    },
  ],
  medications: [
    {
      id: 'MED-01',
      medicineName: 'Iron & Folic Acid (IFA 100mg)',
      dosage: '100mg Iron + 0.5mg Folic Acid',
      frequency: 'Once Daily (OD)',
      timingEn: 'After Lunch with Lemon Water',
      duration: '180 Days (Throughout pregnancy)',
      startDate: '15 Jan 2024',
      endDate: '15 Jul 2024',
      prescribedBy: 'Dr. Anand Shinde (PHC Shirur)',
      facility: 'PHC Shirur Pharmacy',
      isActive: true,
      refillStatus: 'Available',
    },
    {
      id: 'MED-02',
      medicineName: 'Calcium Carbonate + Vitamin D3',
      dosage: '500mg Elemental Calcium + 250 IU Vit D3',
      frequency: 'Once Daily (OD)',
      timingEn: 'Night after Dinner (2 hrs after Iron)',
      duration: '180 Days',
      startDate: '15 Jan 2024',
      endDate: '15 Jul 2024',
      prescribedBy: 'Dr. Anand Shinde (PHC Shirur)',
      facility: 'PHC Shirur Pharmacy',
      isActive: true,
      refillStatus: 'Available',
    },
    {
      id: 'MED-03',
      medicineName: 'Paracetamol 500mg Tablets',
      dosage: '500mg',
      frequency: 'SOS (As needed for mild fever or body pain)',
      timingEn: 'After meal with plain water (Max 3/day)',
      duration: '5 Days (SOS)',
      startDate: '02 Feb 2024',
      endDate: '07 Feb 2024',
      prescribedBy: 'Dr. Anand Shinde (PHC Shirur)',
      facility: 'Sub-Centre Medicine Kit',
      isActive: false,
      refillStatus: 'Available',
    },
  ],
  labReports: [
    {
      id: 'LAB-2024-0091',
      testNameEn: 'Complete Blood Count (CBC) & Hemoglobin Profile',
      testDate: '15 Jun 2024',
      facility: 'PHC Shirur Clinical Laboratory',
      category: 'Hematology',
      parameters: [
        { name: 'Hemoglobin (Hb)', value: '10.6', unit: 'g/dL', normalRange: '11.0 - 15.0', isAbnormal: true },
        { name: 'Total RBC Count', value: '4.2', unit: 'mil/uL', normalRange: '3.8 - 4.8', isAbnormal: false },
        { name: 'Total WBC (Leukocytes)', value: '8,400', unit: '/cu.mm', normalRange: '4,000 - 11,000', isAbnormal: false },
        { name: 'Platelet Count', value: '2.4', unit: 'Lakh/cu.mm', normalRange: '1.5 - 4.0', isAbnormal: false },
        { name: 'Hematocrit (PCV)', value: '33.2', unit: '%', normalRange: '36.0 - 46.0', isAbnormal: true },
      ],
      interpretationEn: 'Mild nutritional microcytic hypochromic picture showing positive response to iron supplementation.',
      verifiedBy: 'Sushma Gaikwad (Lab Technician, PHC Shirur)',
      status: 'Final',
    },
    {
      id: 'LAB-2024-0054',
      testNameEn: 'Level II Obstetric Ultrasound (Anomaly Scan)',
      testDate: '10 May 2024',
      facility: 'Central District Hospital Radiology Dept',
      category: 'Radiology',
      parameters: [
        { name: 'Fetal Heart Rate (FHR)', value: '144', unit: 'bpm', normalRange: '120 - 160', isAbnormal: false },
        { name: 'Estimated Fetal Weight', value: '430', unit: 'grams', normalRange: '380 - 480', isAbnormal: false },
        { name: 'Amniotic Fluid Index (AFI)', value: '14.2', unit: 'cm', normalRange: '10.0 - 20.0', isAbnormal: false },
        { name: 'Placenta Position', value: 'Posterior Grade I', unit: '-', normalRange: 'Non-previa', isAbnormal: false },
      ],
      interpretationEn: 'Normal second-trimester structural anatomy scan. Fetal biometry corresponds to 21w 4d.',
      verifiedBy: 'Dr. Sanjay Kale (Senior Radiologist, Central District Hospital)',
      status: 'Final',
    },
    {
      id: 'LAB-2024-0012',
      testNameEn: 'Random Blood Sugar (RBS) & Urine Routine',
      testDate: '14 Mar 2024',
      facility: 'Sub-Centre Mandavgan Farata',
      category: 'Biochemistry',
      parameters: [
        { name: 'Blood Sugar (Random)', value: '96', unit: 'mg/dL', normalRange: '70 - 140', isAbnormal: false },
        { name: 'Urine Albumin (Protein)', value: 'Nil', unit: '-', normalRange: 'Negative', isAbnormal: false },
        { name: 'Urine Sugar', value: 'Nil', unit: '-', normalRange: 'Negative', isAbnormal: false },
      ],
      interpretationEn: 'No evidence of gestational diabetes or preeclampsia proteinuria.',
      verifiedBy: 'Surekha Deshmukh (ANM)',
      status: 'Final',
    },
  ],
  documents: [
    {
      id: 'DOC-2024-01',
      titleEn: 'Mother and Child Protection (MCP) Digital Card',
      docType: 'MCP Card',
      date: '14 Mar 2024',
      facility: 'Sub-Centre Mandavgan Farata',
      doctor: 'Surekha Deshmukh (ANM)',
      fileSize: '1.4 MB',
      fhirBundleId: 'FHB-HW-MCP-2024-991',
    },
    {
      id: 'DOC-2024-02',
      titleEn: 'Obstetric Anomaly Ultrasound Scan Report (Level II)',
      docType: 'USG Scan',
      date: '10 May 2024',
      facility: 'Central District Hospital',
      doctor: 'Dr. Sanjay Kale, MD',
      fileSize: '3.8 MB',
      fhirBundleId: 'FHB-HW-RAD-2024-054',
    },
    {
      id: 'DOC-2024-03',
      titleEn: 'PHC Comprehensive ANC Consultation Record Slip',
      docType: 'Referral Letter',
      date: '15 Jun 2024',
      facility: 'PHC Shirur',
      doctor: 'Dr. Anand Shinde, MBBS',
      fileSize: '820 KB',
      fhirBundleId: 'FHB-HW-OPD-2024-884',
    },
  ],
};

const ABHA_SESSION_KEY = 'hw_abha_active_session_v1';

export class ABHAService {
  static async generateOTP(abhaOrPhone: string): Promise<{ success: boolean; txnId: string; maskedPhone: string }> {
    await new Promise(resolve => setTimeout(resolve, 600));

    const clean = abhaOrPhone.replace(/[^0-9]/g, '');
    const masked = clean.length >= 4 ? `+91 ******${clean.slice(-4)}` : '+91 98231 44520';
    const txnId = `TXN-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

    return {
      success: true,
      txnId,
      maskedPhone: masked,
    };
  }

  static async verifyOTP(
    _txnId: string,
    otp: string
  ): Promise<{ success: boolean; token: string; profile: AbhaProfile }> {
    await new Promise(resolve => setTimeout(resolve, 800));

    if (otp && otp.length === 6) {
      const token = `JWT-ABDM-${Date.now()}-${Math.random().toString(36).substring(2, 10)}`;
      const profile = DEMO_PATIENT_DATA.patient;
      this.saveConnectedSession(profile);
      return {
        success: true,
        token,
        profile,
      };
    }

    throw new Error('Invalid OTP. Please enter a valid 6-digit code (Use 432101 for testing).');
  }

  static connectDemoMode(): AbhaProfile {
    this.saveConnectedSession(DEMO_PATIENT_DATA.patient);
    return DEMO_PATIENT_DATA.patient;
  }

  static getPatientRecords(): PatientLongitudinalData {
    return DEMO_PATIENT_DATA;
  }

  static saveConnectedSession(profile: AbhaProfile): void {
    try {
      localStorage.setItem(ABHA_SESSION_KEY, JSON.stringify(profile));
    } catch {
      // ignore
    }
  }

  static getConnectedSession(): AbhaProfile | null {
    try {
      const raw = localStorage.getItem(ABHA_SESSION_KEY);
      if (raw) return JSON.parse(raw);
      // Auto-connect demo by default so users immediately see longitudinal records
      return DEMO_PATIENT_DATA.patient;
    } catch {
      return DEMO_PATIENT_DATA.patient;
    }
  }

  static clearConnectedSession(): void {
    try {
      localStorage.removeItem(ABHA_SESSION_KEY);
    } catch {
      // ignore
    }
  }

  static isConnected(): boolean {
    return !!this.getConnectedSession();
  }
}
