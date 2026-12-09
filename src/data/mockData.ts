export interface PatientProfile {
  id: string;
  nameEn: string;
  abhaId: string;
  aadhaarLast4: string;
  age: number;
  gender: 'Female' | 'Male' | 'Other';
  village: string;
  block: string;
  district: string;
  bloodGroup: string;
  phone: string;
  conditions: string[];
  riskLevel: 'normal' | 'moderate' | 'high';
  lastVisit: string;
  nextFollowUp: string;
}

export interface VisitRecord {
  id: string;
  date: string;
  facility: string;
  facilityType: 'PHC' | 'Sub-Centre' | 'District Hospital' | 'Rural Hospital';
  doctor: string;
  diagnosis: string;
  prescription: string;
  notes: string;
  vitals: {
    bp: string;
    pulse: string;
    sugar: string;
    weight: string;
  };
}

export interface MedicineItem {
  id: string;
  name: string;
  generic: string;
  category: string;
  status: 'available' | 'low' | 'out';
  qty: number;
  unit: string;
  batchNo: string;
  expiryDate: string;
}

export interface Facility {
  id: string;
  name: string;
  type: 'PHC' | 'Sub-Centre' | 'Rural Hospital' | 'District Hospital';
  distance: string;
  updatedAt: string;
  beds: number;
  doctorInCharge: string;
  phone: string;
  medicines: MedicineItem[];
}

export interface AshaTask {
  id: string;
  patientName: string;
  patientId: string;
  taskEn: string;
  priority: 'high' | 'medium' | 'normal';
  time: string;
  condition: 'pregnant' | 'diabetic' | 'tb' | 'hypertensive' | 'newborn';
  done: boolean;
}

export interface ConsultRequest {
  id: string;
  patientName: string;
  patientAge: number;
  patientGender: string;
  abhaId: string;
  ashaName: string;
  village: string;
  requestTime: string;
  condition: 'pregnant' | 'diabetic' | 'hypertension' | 'fever' | 'pediatric';
  urgency: 'urgent' | 'normal';
  reason: string;
  vitals: {
    bp: string;
    sugar: string;
    pulse: string;
    temp: string;
    spO2: string;
  };
}

export const CURRENT_PATIENT: PatientProfile = {
  id: 'PT-001',
  nameEn: 'Sunita Ramchandra Jadhav',
  abhaId: 'HW-24-00000001',
  aadhaarLast4: '4821',
  age: 28,
  gender: 'Female',
  village: 'Vadgaon',
  block: 'Shirur',
  district: 'Central District',
  bloodGroup: 'B+',
  phone: '9822304912',
  conditions: ['Antenatal 7th Month', 'Mild Anemia (Hb 10.2 g/dL)'],
  riskLevel: 'moderate',
  lastVisit: '15 Jun 2024',
  nextFollowUp: 'Tomorrow, 10:30 AM (PHC Shirur)',
};

export const PAST_VISITS: VisitRecord[] = [
  {
    id: 'VISIT-101',
    date: '15 Jun 2024',
    facility: 'PHC Shirur',
    facilityType: 'PHC',
    doctor: 'Dr. Meera Deshmukh (Medical Officer)',
    diagnosis: 'Antenatal Checkup (ANC 3) — Satisfactory fetal growth',
    prescription: 'Iron Folic Acid (100mg) OD, Calcium Carbonate (500mg) BD',
    notes: 'Blood pressure stable. Advised green leafy vegetables and iron-rich fruits.',
    vitals: {
      bp: '118/76 mmHg',
      pulse: '76 bpm',
      sugar: '94 mg/dL (Random)',
      weight: '58 kg'
    }
  },
  {
    id: 'VISIT-102',
    date: '2 Jun 2024',
    facility: 'Sub-Centre Vadgaon',
    facilityType: 'Sub-Centre',
    doctor: 'Sunanda Patil (ANM)',
    diagnosis: 'Routine BP and Weight Monitoring',
    prescription: 'Continue daily iron-folic acid tablets',
    notes: 'Calcium refill scheduled for next week upon stock arrival.',
    vitals: {
      bp: '120/80 mmHg',
      pulse: '74 bpm',
      sugar: '—',
      weight: '57 kg'
    }
  },
  {
    id: 'VISIT-103',
    date: '10 May 2024',
    facility: 'Central District Hospital',
    facilityType: 'District Hospital',
    doctor: 'Dr. Sanjay Kale (Sonologist)',
    diagnosis: 'Ultrasound Scan — Normal single intrauterine gestation',
    prescription: 'Normal scan findings — continue routine ANC follow-up at PHC',
    notes: 'Placental position and amniotic fluid within normal limits.',
    vitals: {
      bp: '116/74 mmHg',
      pulse: '72 bpm',
      sugar: '90 mg/dL',
      weight: '56 kg'
    }
  }
];

export const FACILITIES_DATA: Facility[] = [
  {
    id: 'FAC-01',
    name: 'PHC Shirur',
    type: 'PHC',
    distance: '2.3 km',
    updatedAt: '30 mins ago',
    beds: 6,
    doctorInCharge: 'Dr. Meera Deshmukh',
    phone: '02138-222340',
    medicines: [
      { id: 'M-01', name: 'Paracetamol 500mg', generic: 'Acetaminophen', category: 'Antipyretic', status: 'available', qty: 450, unit: 'Tablets', batchNo: 'PCM-2024-91', expiryDate: '12/2026' },
      { id: 'M-02', name: 'Iron Folic Acid', generic: 'Ferrous Salt + Folate', category: 'Maternal Nutrition', status: 'available', qty: 120, unit: 'Tablets', batchNo: 'IFA-9842', expiryDate: '08/2026' },
      { id: 'M-03', name: 'ORS Sachet', generic: 'Oral Rehydration Salts', category: 'Hydration', status: 'low', qty: 18, unit: 'Sachets', batchNo: 'ORS-5412', expiryDate: '05/2027' },
      { id: 'M-04', name: 'Amoxicillin 250mg', generic: 'Amoxicillin Trihydrate', category: 'Antibiotic', status: 'out', qty: 0, unit: 'Capsules', batchNo: 'AMX-001', expiryDate: 'Expired' },
      { id: 'M-05', name: 'Metformin 500mg', generic: 'Metformin Hydrochloride', category: 'Antidiabetic', status: 'available', qty: 260, unit: 'Tablets', batchNo: 'MET-8840', expiryDate: '11/2026' },
      { id: 'M-06', name: 'Amlodipine 5mg', generic: 'Amlodipine Besylate', category: 'Antihypertensive', status: 'available', qty: 310, unit: 'Tablets', batchNo: 'AML-3321', expiryDate: '04/2027' },
      { id: 'M-07', name: 'Tetanus Toxoid (TT)', generic: 'Tetanus Vaccine', category: 'Immunization', status: 'available', qty: 45, unit: 'Vials', batchNo: 'TT-7711', expiryDate: '09/2025' },
    ]
  },
  {
    id: 'FAC-02',
    name: 'Sub-Centre Vadgaon',
    type: 'Sub-Centre',
    distance: '0.5 km',
    updatedAt: '2 hours ago',
    beds: 2,
    doctorInCharge: 'Sunanda Patil (ANM)',
    phone: '02138-289011',
    medicines: [
      { id: 'M-11', name: 'Paracetamol 500mg', generic: 'Acetaminophen', category: 'Antipyretic', status: 'available', qty: 85, unit: 'Tablets', batchNo: 'PCM-1102', expiryDate: '12/2026' },
      { id: 'M-12', name: 'Iron Folic Acid', generic: 'Ferrous Salt + Folate', category: 'Maternal Nutrition', status: 'low', qty: 22, unit: 'Tablets', batchNo: 'IFA-9911', expiryDate: '08/2026' },
      { id: 'M-13', name: 'ORS Sachet', generic: 'Oral Rehydration Salts', category: 'Hydration', status: 'available', qty: 65, unit: 'Sachets', batchNo: 'ORS-9002', expiryDate: '05/2027' },
      { id: 'M-14', name: 'Albendazole 400mg', generic: 'Albendazole', category: 'Deworming', status: 'available', qty: 40, unit: 'Tablets', batchNo: 'ALB-3100', expiryDate: '02/2027' }
    ]
  },
  {
    id: 'FAC-03',
    name: 'Rural Hospital Khed',
    type: 'Rural Hospital',
    distance: '14 km',
    updatedAt: '1 hour ago',
    beds: 30,
    doctorInCharge: 'Dr. Vikas Thorat (Chief Medical Officer)',
    phone: '02135-244100',
    medicines: [
      { id: 'M-21', name: 'Paracetamol 500mg', generic: 'Acetaminophen', category: 'Antipyretic', status: 'available', qty: 1200, unit: 'Tablets', batchNo: 'PCM-9912', expiryDate: '01/2027' },
      { id: 'M-22', name: 'Amoxicillin 250mg', generic: 'Amoxicillin', category: 'Antibiotic', status: 'available', qty: 420, unit: 'Capsules', batchNo: 'AMX-4420', expiryDate: '09/2026' },
      { id: 'M-23', name: 'Metformin 500mg', generic: 'Metformin', category: 'Antidiabetic', status: 'available', qty: 650, unit: 'Tablets', batchNo: 'MET-7721', expiryDate: '03/2027' },
      { id: 'M-24', name: 'Insulin Regular 40IU', generic: 'Human Insulin', category: 'Antidiabetic', status: 'available', qty: 35, unit: 'Vials', batchNo: 'INS-1090', expiryDate: '11/2025' }
    ]
  },
  {
    id: 'FAC-04',
    name: 'Sub-Centre Takli',
    type: 'Sub-Centre',
    distance: '5.1 km',
    updatedAt: '4 hours ago',
    beds: 2,
    doctorInCharge: 'Chhaya Shinde (ANM)',
    phone: '02138-290401',
    medicines: [
      { id: 'M-31', name: 'Paracetamol 500mg', generic: 'Acetaminophen', category: 'Antipyretic', status: 'low', qty: 12, unit: 'Tablets', batchNo: 'PCM-8812', expiryDate: '10/2026' },
      { id: 'M-32', name: 'Iron Folic Acid', generic: 'Ferrous Salt + Folate', category: 'Maternal Nutrition', status: 'out', qty: 0, unit: 'Tablets', batchNo: '—', expiryDate: '—' },
      { id: 'M-33', name: 'ORS Sachet', generic: 'Oral Rehydration Salts', category: 'Hydration', status: 'available', qty: 25, unit: 'Sachets', batchNo: 'ORS-3319', expiryDate: '06/2027' }
    ]
  }
];

export const ASHA_USER = {
  name: 'Suman Tai Patil',
  nameEn: 'Suman Tai Patil',
  village: 'Vadgaon',
  block: 'Shirur',
  district: 'Central District',
  ashaId: 'ASHA-HW-2024-0847',
  patientsCount: 127,
  highRiskCount: 14,
  phone: '9423180912',
  joinedYear: '2018'
};

export const INITIAL_ASHA_TASKS: AshaTask[] = [
  {
    id: 'TASK-1',
    patientName: 'Sunita Jadhav',
    patientId: 'PT-001',
    taskEn: 'Antenatal check — 7th month (ANC 3) weight and BP log',
    priority: 'high',
    time: '10:00 AM',
    condition: 'pregnant',
    done: false
  },
  {
    id: 'TASK-2',
    patientName: 'Mahadev Patil',
    patientId: 'PT-002',
    taskEn: 'Diabetes follow-up · Blood glucose test and HbA1c pending',
    priority: 'medium',
    time: '02:00 PM',
    condition: 'diabetic',
    done: false
  },
  {
    id: 'TASK-3',
    patientName: 'Rukmini Shinde',
    patientId: 'PT-003',
    taskEn: 'DOTS — TB direct observation dose and symptom logging',
    priority: 'high',
    time: '08:00 AM',
    condition: 'tb',
    done: true
  },
  {
    id: 'TASK-4',
    patientName: 'Radhabai Kadam',
    patientId: 'PT-004',
    taskEn: 'Hypertension check and pill count verification',
    priority: 'medium',
    time: '04:00 PM',
    condition: 'hypertensive',
    done: false
  },
  {
    id: 'TASK-5',
    patientName: 'Aniket Bhosale (Infant)',
    patientId: 'PT-005',
    taskEn: 'Child Immunization — Pentavalent 3 and Rotavirus dose',
    priority: 'high',
    time: '11:30 AM',
    condition: 'newborn',
    done: false
  }
];

export const VILLAGE_PATIENTS_REGISTRY: PatientProfile[] = [
  CURRENT_PATIENT,
  {
    id: 'PT-002',
    nameEn: 'Mahadev Vitthal Patil',
    abhaId: 'HW-24-00000002',
    aadhaarLast4: '3310',
    age: 58,
    gender: 'Male',
    village: 'Vadgaon',
    block: 'Shirur',
    district: 'Central District',
    bloodGroup: 'O+',
    phone: '9822451001',
    conditions: ['Type 2 Diabetes', 'Hypertension'],
    riskLevel: 'high',
    lastVisit: '5 Jun 2024',
    nextFollowUp: 'Today 02:00 PM'
  },
  {
    id: 'PT-003',
    nameEn: 'Rukmini Baban Shinde',
    abhaId: 'HW-24-00000003',
    aadhaarLast4: '9012',
    age: 42,
    gender: 'Female',
    village: 'Vadgaon',
    block: 'Shirur',
    district: 'Central District',
    bloodGroup: 'A+',
    phone: '9822890043',
    conditions: ['Pulmonary TB - DOTS Category 1'],
    riskLevel: 'high',
    lastVisit: '1 Jun 2024',
    nextFollowUp: 'Daily DOTS Dose'
  },
  {
    id: 'PT-004',
    nameEn: 'Radhabai Namdev Kadam',
    abhaId: 'HW-24-00000004',
    aadhaarLast4: '1109',
    age: 64,
    gender: 'Female',
    village: 'Vadgaon',
    block: 'Shirur',
    district: 'Central District',
    bloodGroup: 'B+',
    phone: '9420112890',
    conditions: ['Hypertension Stage 2'],
    riskLevel: 'moderate',
    lastVisit: '28 May 2024',
    nextFollowUp: 'Today 04:00 PM'
  },
  {
    id: 'PT-005',
    nameEn: 'Aniket Rahul Bhosale',
    abhaId: 'HW-24-00000005',
    aadhaarLast4: '8820',
    age: 1,
    gender: 'Male',
    village: 'Vadgaon',
    block: 'Shirur',
    district: 'Central District',
    bloodGroup: 'O+',
    phone: '9850123901',
    conditions: ['Infant Immunization Tracking'],
    riskLevel: 'normal',
    lastVisit: '12 May 2024',
    nextFollowUp: 'Today 11:30 AM'
  }
];

export const INITIAL_CONSULT_REQUESTS: ConsultRequest[] = [
  {
    id: 'RC-001',
    patientName: 'Sunita Jadhav',
    patientAge: 28,
    patientGender: 'Female',
    abhaId: 'HW-24-00000001',
    ashaName: 'Suman Tai Patil',
    village: 'Vadgaon',
    requestTime: '2 mins ago',
    condition: 'pregnant',
    urgency: 'normal',
    reason: 'Mild abdominal discomfort and fatigue — 7th month antenatal consultation',
    vitals: {
      bp: '118/76',
      sugar: '94',
      pulse: '76',
      temp: '98.4°F',
      spO2: '99%'
    }
  },
  {
    id: 'RC-002',
    patientName: 'Mahadev Patil',
    patientAge: 58,
    patientGender: 'Male',
    abhaId: 'HW-24-00000002',
    ashaName: 'Suman Tai Patil',
    village: 'Vadgaon',
    requestTime: '8 mins ago',
    condition: 'diabetic',
    urgency: 'urgent',
    reason: 'Severely elevated blood sugar (fasting 380 mg/dL) with severe headache',
    vitals: {
      bp: '150/98',
      sugar: '380',
      pulse: '92',
      temp: '98.6°F',
      spO2: '97%'
    }
  },
  {
    id: 'RC-003',
    patientName: 'Maruti Shinde',
    patientAge: 62,
    patientGender: 'Male',
    abhaId: 'HW-24-00000019',
    ashaName: 'Chhaya Shinde',
    village: 'Takli',
    requestTime: '15 mins ago',
    condition: 'fever',
    urgency: 'normal',
    reason: '3-day body ache and 102°F fever, malaria screening requested',
    vitals: {
      bp: '124/82',
      sugar: '110',
      pulse: '88',
      temp: '102.1°F',
      spO2: '96%'
    }
  }
];

export const ADMIN_TREND_DATA = [
  { day: 'Mon', consultations: 145, teleconsult: 32 },
  { day: 'Tue', consultations: 162, teleconsult: 45 },
  { day: 'Wed', consultations: 158, teleconsult: 41 },
  { day: 'Thu', consultations: 191, teleconsult: 58 },
  { day: 'Fri', consultations: 184, teleconsult: 62 },
  { day: 'Sat', consultations: 203, teleconsult: 71 },
  { day: 'Sun', consultations: 147, teleconsult: 38 },
];

export const ADMIN_FACILITIES_METRICS = [
  {
    name: 'PHC Shirur',
    type: 'PHC',
    patients: 284,
    consults: 47,
    referrals: 8,
    pendingReferrals: 3,
    medicineStatus: 'adequate',
    staffPresent: '4/5',
  },
  {
    name: 'PHC Vadgaon',
    type: 'PHC',
    patients: 196,
    consults: 31,
    referrals: 5,
    pendingReferrals: 5,
    medicineStatus: 'low',
    staffPresent: '3/5',
  },
  {
    name: 'Rural Hospital Khed',
    type: 'Rural Hospital',
    patients: 412,
    consults: 89,
    referrals: 21,
    pendingReferrals: 7,
    medicineStatus: 'adequate',
    staffPresent: '8/10',
  },
  {
    name: 'Sub-Centre Takli',
    type: 'Sub-Centre',
    patients: 84,
    consults: 12,
    referrals: 2,
    pendingReferrals: 2,
    medicineStatus: 'critical',
    staffPresent: '1/2',
  },
  {
    name: 'PHC Mandavgan',
    type: 'PHC',
    patients: 172,
    consults: 28,
    referrals: 4,
    pendingReferrals: 1,
    medicineStatus: 'adequate',
    staffPresent: '4/4',
  }
];

export const MARQUEE_BIOMARKERS = [
  { name: 'Hemoglobin (Hb)', value: '11.2', unit: 'g/dL', status: 'optimal', desc: 'Maternal anemia index across rural PHCs' },
  { name: 'Blood Glucose (Fasting)', value: '96', unit: 'mg/dL', status: 'optimal', desc: 'Screened at NCD door-to-door visits' },
  { name: 'Blood Pressure', value: '118/76', unit: 'mmHg', status: 'optimal', desc: 'Standard adult screening profile' },
  { name: 'SpO2 Oxygen', value: '99', unit: '%', status: 'optimal', desc: 'Pulse oximeter field reading' },
  { name: 'Fetal Heart Rate', value: '144', unit: 'bpm', status: 'optimal', desc: 'Fetal Doppler monitor at Sub-Centre' },
  { name: 'Maternal Ferritin', value: '48', unit: 'ng/mL', status: 'optimal', desc: 'Iron reserves supporting pregnancy' },
  { name: 'Vitamin D3', value: '34', unit: 'ng/mL', status: 'optimal', desc: 'Bone density and pediatric health' },
  { name: 'Immunization Rate', value: '94.8', unit: '%', status: 'optimal', desc: 'Regional immunization coverage target' },
];
