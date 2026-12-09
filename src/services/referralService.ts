export type ReferralStage =
  | 'CREATED'
  | 'NOTIFIED'
  | 'ACCEPTED'
  | 'IN_TRANSIT'
  | 'REACHED'
  | 'ADMITTED'
  | 'COMPLETED'
  | 'OVERDUE'
  | 'CANCELLED';

export type ReferralFilterType = 'ALL' | 'ACTIVE' | 'OVERDUE' | 'COMPLETED';

/**
 * Aggregated referral pipeline KPI counts.
 */
export interface ReferralSummaryStats {
  total: number;
  active: number;
  overdue: number;
  completed: number;
}

export type UrgencyLevel = 'EMERGENCY' | 'URGENT' | 'ROUTINE' | 'ELECTIVE';

export interface UrgencyConfig {
  level: UrgencyLevel;
  maxHours: number;
  labelEn: string;
  badgeClass: string;
}

export const URGENCY_CONFIGS: Record<UrgencyLevel, UrgencyConfig> = {
  EMERGENCY: {
    level: 'EMERGENCY',
    maxHours: 2,
    labelEn: 'Emergency (<=2h)',
    badgeClass: 'bg-red-100 text-red-800 border-red-300',
  },
  URGENT: {
    level: 'URGENT',
    maxHours: 24,
    labelEn: 'Urgent (<=24h)',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-300',
  },
  ROUTINE: {
    level: 'ROUTINE',
    maxHours: 72,
    labelEn: 'Routine (<=72h)',
    badgeClass: 'bg-blue-100 text-blue-800 border-blue-300',
  },
  ELECTIVE: {
    level: 'ELECTIVE',
    maxHours: 168,
    labelEn: 'Elective (<=7 days)',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  },
};

export interface HospitalFacility {
  id: string;
  nameEn: string;
  typeEn: string;
  distanceKm: number;
  totalBeds: number;
  icuBedsAvailable: number;
  generalBedsAvailable: number;
  specialties: string[];
  ambulanceAvailable: boolean;
  ambulanceType: '108 ALS' | '108 BLS' | '102 Janani Express' | 'ALS & BLS';
  phone: string;
  address: string;
}

export const HOSPITALS_DIRECTORY: HospitalFacility[] = [
  {
    id: 'HOSP-01',
    nameEn: 'Central District Hospital',
    typeEn: 'Tertiary District Hospital',
    distanceKm: 42,
    totalBeds: 350,
    icuBedsAvailable: 8,
    generalBedsAvailable: 45,
    specialties: [
      'Obstetrics & Gynecology (OBGYN)',
      'Cardiology',
      'Pediatrics',
      'General Surgery',
      'Orthopedics',
      'Nephrology',
    ],
    ambulanceAvailable: true,
    ambulanceType: 'ALS & BLS',
    phone: '+91 20 2727 3400',
    address: 'Central Hospital Campus - 411027',
  },
  {
    id: 'HOSP-02',
    nameEn: 'Regional Medical College & General Hospital',
    typeEn: 'Apex Tertiary Medical College Hospital',
    distanceKm: 48,
    totalBeds: 1290,
    icuBedsAvailable: 22,
    generalBedsAvailable: 110,
    specialties: [
      'All Super-Specialties',
      'Cardiology & CTVS',
      'Neurosurgery',
      'High-Risk Maternal Unit',
      'NICU / PICU',
    ],
    ambulanceAvailable: true,
    ambulanceType: '108 ALS',
    phone: '+91 20 2612 8000',
    address: 'Station Road, Central Zone - 411001',
  },
  {
    id: 'HOSP-03',
    nameEn: 'Sub-District Hospital Shirur',
    typeEn: 'Sub-District Hospital',
    distanceKm: 3.5,
    totalBeds: 50,
    icuBedsAvailable: 3,
    generalBedsAvailable: 14,
    specialties: [
      'General Medicine',
      'Obstetrics & Gynecology (OBGYN)',
      'Pediatrics',
      'Ophthalmology',
    ],
    ambulanceAvailable: true,
    ambulanceType: '102 Janani Express',
    phone: '+91 2138 222108',
    address: 'Main Highway, Shirur - 412210',
  },
  {
    id: 'HOSP-04',
    nameEn: 'Rural Hospital Khed',
    typeEn: 'Rural Hospital (FRU)',
    distanceKm: 14,
    totalBeds: 30,
    icuBedsAvailable: 2,
    generalBedsAvailable: 8,
    specialties: [
      'General Medicine',
      'General Surgery',
      'Obstetrics',
      'Pediatrics',
    ],
    ambulanceAvailable: true,
    ambulanceType: '108 BLS',
    phone: '+91 2135 244100',
    address: 'Central Square, Khed - 410505',
  },
  {
    id: 'HOSP-05',
    nameEn: 'Regional Chest & Tuberculosis Specialty Hospital',
    typeEn: 'Specialized Pulmonology & MDR-TB Hospital',
    distanceKm: 43,
    totalBeds: 100,
    icuBedsAvailable: 4,
    generalBedsAvailable: 28,
    specialties: [
      'Pulmonology',
      'MDR / XDR Tuberculosis',
      'Thoracic Medicine',
    ],
    ambulanceAvailable: true,
    ambulanceType: '108 BLS',
    phone: '+91 20 2727 1822',
    address: 'Chest Hospital Campus - 411027',
  },
];

export interface StageHistoryItem {
  stage: ReferralStage;
  timestamp: string;
  locationEn: string;
  notesEn: string;
}

export interface DoctorFeedbackData {
  id: string;
  receivingDoctorName: string;
  receivingHospital: string;
  specialty: string;
  date: string;
  outcomeStatus: 'ADMITTED' | 'OPD_TREATED' | 'TRANSFERRED' | 'DISCHARGED';
  finalDiagnosisEn: string;
  treatmentSummaryEn: string;
  counterReferralAdviceEn: string;
  followUpDate: string;
}

export interface ReminderEntry {
  id: string;
  timestamp: string;
  recipient: 'PATIENT' | 'ASHA' | 'HOSPITAL';
  recipientName: string;
  channel: 'SMS' | 'APP' | 'VOICE';
  messageEn: string;
  status: 'DELIVERED' | 'SENT' | 'FAILED';
}

export interface ReferralItem {
  id: string; // Token format: REF-YYYYMMDD-RANDOM
  patientId: string;
  patientNameEn: string;
  patientPhone: string;
  patientVillage: string;
  patientAge: number;
  patientGender: string;
  abhaId: string;

  referringFacilityEn: string;
  referringDoctorEn: string;

  targetHospitalId: string;
  targetHospitalNameEn: string;
  departmentEn: string;

  urgency: UrgencyLevel;
  primaryReasonEn: string;
  provisionalDiagnosis: string;
  vitalsSummary: {
    bp: string;
    pulse: string;
    spO2: string;
    sugar?: string;
  };

  transportNeeded: boolean;
  transportType?: '108_AMBULANCE' | '102_JANANI' | 'OWN_VEHICLE';
  transportStatus?: {
    vehicleNumber: string;
    driverName: string;
    driverPhone: string;
    etaMinutes: number;
    liveStatusEn: string;
  };

  ashaEscortAssigned: boolean;
  ashaName?: string;
  ashaPhone?: string;

  stage: ReferralStage;
  createdAt: string;
  updatedAt: string;
  stageHistory: StageHistoryItem[];

  isOverdue: boolean;
  overdueHours?: number;

  reminders: ReminderEntry[];
  feedback?: DoctorFeedbackData;
}

export const STAGES_ORDER: ReferralStage[] = [
  'CREATED',
  'NOTIFIED',
  'ACCEPTED',
  'IN_TRANSIT',
  'REACHED',
  'ADMITTED',
  'COMPLETED',
];

export const STAGE_CONFIGS: Record<ReferralStage, { labelEn: string; stepNumber: number }> = {
  CREATED: { labelEn: 'Token Created', stepNumber: 1 },
  NOTIFIED: { labelEn: 'Patient & ASHA Notified', stepNumber: 2 },
  ACCEPTED: { labelEn: 'Hospital Desk Accepted', stepNumber: 3 },
  IN_TRANSIT: { labelEn: 'In Transit / Dispatched', stepNumber: 4 },
  REACHED: { labelEn: 'Reached Destination', stepNumber: 5 },
  ADMITTED: { labelEn: 'Admitted / In Consultation', stepNumber: 6 },
  COMPLETED: { labelEn: 'Treatment Complete & Counter-Referral', stepNumber: 7 },
  OVERDUE: { labelEn: 'Overdue Alert', stepNumber: 0 },
  CANCELLED: { labelEn: 'Cancelled', stepNumber: -1 },
};

/**
 * Generates a unique referral token formatted as `REF-YYYYMMDD-XXXX`.
 *
 * @returns Generated referral token identifier.
 */
export function generateReferralToken(): string {
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return `REF-${dateStr}-${randomSuffix}`;
}

/**
 * Filters a list of referrals by pipeline stage bucket and free-text search query.
 *
 * @param referrals - Source list of referrals.
 * @param filter - Stage bucket filter (`ALL` | `ACTIVE` | `OVERDUE` | `COMPLETED`).
 * @param searchQuery - Optional case-insensitive search string matching patient, token, ABHA ID, or hospital.
 * @returns Filtered referral items.
 */
export function filterReferrals(
  referrals: ReferralItem[],
  filter: ReferralFilterType,
  searchQuery: string = ''
): ReferralItem[] {
  const q = searchQuery.toLowerCase().trim();

  return referrals.filter((r) => {
    const matchesFilter =
      filter === 'ALL'
        ? true
        : filter === 'ACTIVE'
          ? r.stage !== 'COMPLETED' && r.stage !== 'CANCELLED' && !r.isOverdue
          : filter === 'OVERDUE'
            ? r.isOverdue && r.stage !== 'COMPLETED'
            : r.stage === 'COMPLETED';

    const matchesSearch =
      q === '' ||
      r.patientNameEn.toLowerCase().includes(q) ||
      r.id.toLowerCase().includes(q) ||
      r.abhaId.toLowerCase().includes(q) ||
      r.targetHospitalNameEn.toLowerCase().includes(q);

    return matchesFilter && matchesSearch;
  });
}

/**
 * Computes summary pipeline KPI counts across a list of referrals.
 *
 * @param referrals - Source list of referrals.
 * @returns Counts for total, active, overdue, and completed referrals.
 */
export function getSummaryStats(referrals: ReferralItem[]): ReferralSummaryStats {
  return {
    total: referrals.length,
    active: referrals.filter((r) => r.stage !== 'COMPLETED' && r.stage !== 'CANCELLED').length,
    overdue: referrals.filter((r) => r.isOverdue && r.stage !== 'COMPLETED').length,
    completed: referrals.filter((r) => r.stage === 'COMPLETED').length,
  };
}

const STORAGE_KEY = 'hw_referrals_v1';

const INITIAL_REFERRALS: ReferralItem[] = [
  {
    id: 'REF-20240615-9102',
    patientId: 'PT-001',
    patientNameEn: 'Sunita Ramchandra Jadhav',
    patientPhone: '9822304912',
    patientVillage: 'Vadgaon, Shirur',
    patientAge: 28,
    patientGender: 'Female',
    abhaId: 'HW-24-00000001',

    referringFacilityEn: 'Primary Health Centre Shirur',
    referringDoctorEn: 'Dr. Meera Deshmukh (MO, PHC Shirur)',

    targetHospitalId: 'HOSP-01',
    targetHospitalNameEn: 'Central District Hospital',
    departmentEn: 'Department of Obstetrics & Gynecology (OBGYN)',

    urgency: 'URGENT',
    primaryReasonEn: 'High-risk antenatal (7th month) with suspected intrauterine growth lag, requiring tertiary Doppler USG.',
    provisionalDiagnosis: 'High-Risk Pregnancy (O36.5) / Mild Anemia',
    vitalsSummary: {
      bp: '118/76 mmHg',
      pulse: '76 bpm',
      spO2: '99%',
      sugar: '94 mg/dL',
    },

    transportNeeded: true,
    transportType: '102_JANANI',
    transportStatus: {
      vehicleNumber: 'AMB-8419',
      driverName: 'Gajanan Shinde',
      driverPhone: '9890123450',
      etaMinutes: 18,
      liveStatusEn: 'Ambulance en route on Regional Highway',
    },

    ashaEscortAssigned: true,
    ashaName: 'Suman Tai Patil',
    ashaPhone: '9423180912',

    stage: 'IN_TRANSIT',
    createdAt: new Date(Date.now() - 10 * 3600 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    stageHistory: [
      {
        stage: 'CREATED',
        timestamp: '15 Jun, 10:00 AM',
        locationEn: 'PHC Shirur',
        notesEn: 'Digital referral initiated by Dr. Meera Deshmukh.',
      },
      {
        stage: 'NOTIFIED',
        timestamp: '15 Jun, 10:02 AM',
        locationEn: 'SMS Gateway',
        notesEn: 'Automated SMS sent with token and 102 transport tracking.',
      },
      {
        stage: 'ACCEPTED',
        timestamp: '15 Jun, 10:45 AM',
        locationEn: 'Central District Hospital Desk',
        notesEn: 'OBGYN central coordinator confirmed bed and priority slot.',
      },
      {
        stage: 'IN_TRANSIT',
        timestamp: '15 Jun, 01:15 PM',
        locationEn: '102 Janani Ambulance',
        notesEn: 'Patient departed from Vadgaon accompanied by ASHA escort.',
      },
    ],

    isOverdue: false,
    reminders: [
      {
        id: 'REM-01',
        timestamp: '15 Jun, 10:05 AM',
        recipient: 'PATIENT',
        recipientName: 'Sunita Jadhav',
        channel: 'SMS',
        messageEn: 'Your referral REF-20240615-9102 is booked at Central District Hospital. 102 Driver: 9890123450.',
        status: 'DELIVERED',
      },
      {
        id: 'REM-02',
        timestamp: '15 Jun, 12:00 PM',
        recipient: 'ASHA',
        recipientName: 'Suman Tai Patil',
        channel: 'SMS',
        messageEn: 'Reminder: Sunita Jadhav scheduled for 2:00 PM at Central District Hospital.',
        status: 'DELIVERED',
      },
    ],
  },
  {
    id: 'REF-20240612-8840',
    patientId: 'PT-002',
    patientNameEn: 'Mahadev Vitthal Patil',
    patientPhone: '9822451001',
    patientVillage: 'Vadgaon, Shirur',
    patientAge: 58,
    patientGender: 'Male',
    abhaId: 'HW-24-00000002',

    referringFacilityEn: 'Primary Health Centre Shirur',
    referringDoctorEn: 'Dr. Meera Deshmukh',

    targetHospitalId: 'HOSP-02',
    targetHospitalNameEn: 'Regional Medical College & General Hospital',
    departmentEn: 'Department of Cardiology & Emergency ICCU',

    urgency: 'EMERGENCY',
    primaryReasonEn: 'Acute coronary syndrome suspect with severe hyperglycaemia (380 mg/dL) & ST-T changes on ECG.',
    provisionalDiagnosis: 'Acute Coronary Syndrome / Severe Uncontrolled Diabetes',
    vitalsSummary: {
      bp: '150/98 mmHg',
      pulse: '92 bpm',
      spO2: '97%',
      sugar: '380 mg/dL',
    },

    transportNeeded: true,
    transportType: '108_AMBULANCE',
    transportStatus: {
      vehicleNumber: 'AMB-1088',
      driverName: 'Sachin Gaikwad',
      driverPhone: '9822119988',
      etaMinutes: 0,
      liveStatusEn: 'Completed drop to Emergency Resuscitation Unit',
    },

    ashaEscortAssigned: false,
    stage: 'COMPLETED',
    createdAt: new Date(Date.now() - 72 * 3600 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
    stageHistory: [
      {
        stage: 'CREATED',
        timestamp: '12 Jun, 08:30 AM',
        locationEn: 'PHC Shirur',
        notesEn: 'Emergency referral generated with STAT ECG alert.',
      },
      {
        stage: 'NOTIFIED',
        timestamp: '12 Jun, 08:32 AM',
        locationEn: '108 Emergency Control',
        notesEn: '108 Advanced Life Support ambulance dispatched.',
      },
      {
        stage: 'ACCEPTED',
        timestamp: '12 Jun, 08:40 AM',
        locationEn: 'Regional ICCU Desk',
        notesEn: 'ICCU emergency team prepared for triage.',
      },
      {
        stage: 'IN_TRANSIT',
        timestamp: '12 Jun, 08:50 AM',
        locationEn: '108 Ambulance en route',
        notesEn: 'Oxygen and telemetry monitoring underway.',
      },
      {
        stage: 'REACHED',
        timestamp: '12 Jun, 09:55 AM',
        locationEn: 'Emergency Casualty Gate',
        notesEn: 'Arrived at regional emergency casualty.',
      },
      {
        stage: 'ADMITTED',
        timestamp: '12 Jun, 10:10 AM',
        locationEn: 'Cath Lab / ICCU',
        notesEn: 'Coronary angiography and IV insulin stabilization initiated.',
      },
      {
        stage: 'COMPLETED',
        timestamp: '14 Jun, 04:00 PM',
        locationEn: 'Discharge Counter',
        notesEn: 'Patient stabilized, discharged with counter-referral to PHC.',
      },
    ],

    isOverdue: false,
    reminders: [],
    feedback: {
      id: 'FB-001',
      receivingDoctorName: 'Dr. Avinash Sawant (MD, DM Cardiology)',
      receivingHospital: 'Regional Medical College & General Hospital',
      specialty: 'Cardiology & Cath Lab',
      date: '14 Jun 2024',
      outcomeStatus: 'DISCHARGED',
      finalDiagnosisEn: 'Unstable Angina / Single Vessel CAD (70% LAD stenosis managed medically) with uncontrolled Type 2 Diabetes.',
      treatmentSummaryEn: 'Coronary angiography performed. Medical stabilization with dual antiplatelets, statin therapy, and adjusted insulin titration.',
      counterReferralAdviceEn: 'Weekly BP check and 12-lead ECG review at PHC Shirur. Fasting blood sugar monitoring twice monthly.',
      followUpDate: '28 Jun 2024',
    },
  },
  {
    id: 'REF-20240608-7719',
    patientId: 'PT-003',
    patientNameEn: 'Rukmini Baban Shinde',
    patientPhone: '9822890043',
    patientVillage: 'Vadgaon, Shirur',
    patientAge: 42,
    patientGender: 'Female',
    abhaId: 'HW-24-00000003',

    referringFacilityEn: 'Primary Health Centre Shirur',
    referringDoctorEn: 'Dr. Meera Deshmukh',

    targetHospitalId: 'HOSP-05',
    targetHospitalNameEn: 'Regional Chest & Tuberculosis Specialty Hospital',
    departmentEn: 'Pulmonology & GeneXpert Molecular Lab',

    urgency: 'ROUTINE',
    primaryReasonEn: 'Suspected multidrug-resistant pulmonary tuberculosis follow-up, CBNAAT line-probe assay required.',
    provisionalDiagnosis: 'Pulmonary Tuberculosis (A15.0) - High Resistance Suspect',
    vitalsSummary: {
      bp: '112/72 mmHg',
      pulse: '80 bpm',
      spO2: '96%',
      sugar: '104 mg/dL',
    },

    transportNeeded: false,
    ashaEscortAssigned: true,
    ashaName: 'Chhaya Shinde',
    ashaPhone: '9822001122',

    stage: 'COMPLETED',
    createdAt: new Date(Date.now() - 120 * 3600 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 96 * 3600 * 1000).toISOString(),
    stageHistory: [
      {
        stage: 'CREATED',
        timestamp: '08 Jun, 11:00 AM',
        locationEn: 'PHC Shirur',
        notesEn: 'Referral initiated for second-line molecular assay.',
      },
      {
        stage: 'COMPLETED',
        timestamp: '09 Jun, 03:00 PM',
        locationEn: 'Chest Specialty Lab',
        notesEn: 'CBNAAT confirmed Rifampicin Sensitive, Category 1 continued.',
      },
    ],
    isOverdue: false,
    reminders: [],
  },
  {
    id: 'REF-20240614-3319',
    patientId: 'PT-004',
    patientNameEn: 'Radhabai Namdev Kadam',
    patientPhone: '9420112890',
    patientVillage: 'Vadgaon, Shirur',
    patientAge: 64,
    patientGender: 'Female',
    abhaId: 'HW-24-00000004',

    referringFacilityEn: 'Primary Health Centre Shirur',
    referringDoctorEn: 'Dr. Meera Deshmukh',

    targetHospitalId: 'HOSP-01',
    targetHospitalNameEn: 'Central District Hospital',
    departmentEn: 'Department of Ophthalmology',

    urgency: 'ELECTIVE',
    primaryReasonEn: 'Bilateral mature senile cataract evaluation for Phacoemulsification surgery under NPCB.',
    provisionalDiagnosis: 'Senile Cataract Bilateral (H25.9)',
    vitalsSummary: {
      bp: '136/84 mmHg',
      pulse: '72 bpm',
      spO2: '98%',
    },

    transportNeeded: false,
    ashaEscortAssigned: false,
    stage: 'ACCEPTED',
    createdAt: new Date(Date.now() - 40 * 3600 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 35 * 3600 * 1000).toISOString(),
    stageHistory: [
      {
        stage: 'CREATED',
        timestamp: '14 Jun, 09:30 AM',
        locationEn: 'PHC Shirur',
        notesEn: 'Referral generated for elective cataract workup.',
      },
      {
        stage: 'ACCEPTED',
        timestamp: '14 Jun, 12:00 PM',
        locationEn: 'District Hospital Eye OPD',
        notesEn: 'Pre-op cataract slot allocated.',
      },
    ],
    isOverdue: false,
    reminders: [],
  },
  {
    id: 'REF-20240616-1192',
    patientId: 'PT-005',
    patientNameEn: 'Aniket Rahul Bhosale (Infant)',
    patientPhone: '9850123901',
    patientVillage: 'Vadgaon, Shirur',
    patientAge: 1,
    patientGender: 'Male',
    abhaId: 'HW-24-00000005',

    referringFacilityEn: 'Primary Health Centre Shirur',
    referringDoctorEn: 'Dr. Meera Deshmukh',

    targetHospitalId: 'HOSP-01',
    targetHospitalNameEn: 'Central District Hospital',
    departmentEn: 'Department of Pediatrics & SNCU',

    urgency: 'EMERGENCY',
    primaryReasonEn: 'High fever, respiratory distress and suspected febrile convulsions in 1-year infant.',
    provisionalDiagnosis: 'Severe Acute Respiratory Infection (SARI) / Febrile Seizures',
    vitalsSummary: {
      bp: '—',
      pulse: '130 bpm',
      spO2: '91%',
    },

    transportNeeded: true,
    transportType: '108_AMBULANCE',
    transportStatus: {
      vehicleNumber: 'AMB-2290',
      driverName: 'Santosh More',
      driverPhone: '9822334455',
      etaMinutes: 12,
      liveStatusEn: '108 Ambulance arriving at village pickup',
    },

    ashaEscortAssigned: true,
    ashaName: 'Suman Tai Patil',
    ashaPhone: '9423180912',

    stage: 'CREATED',
    createdAt: new Date(Date.now() - 3.5 * 3600 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 3.5 * 3600 * 1000).toISOString(),
    stageHistory: [
      {
        stage: 'CREATED',
        timestamp: '3.5 hours ago',
        locationEn: 'PHC Shirur',
        notesEn: 'Emergency pediatric referral created.',
      },
    ],
    isOverdue: true,
    overdueHours: 1.5,
    reminders: [
      {
        id: 'REM-05',
        timestamp: '2 hours ago',
        recipient: 'ASHA',
        recipientName: 'Suman Tai Patil',
        channel: 'SMS',
        messageEn: 'URGENT: Aniket Bhosale referral overdue. Contact 108 immediately.',
        status: 'DELIVERED',
      },
    ],
  },
];

/**
 * Service managing inter-facility patient referrals, 7-stage lifecycle transitions,
 * SLA overdue monitoring, reminders, and specialist counter-referral feedback.
 */
class ReferralService {
  private referrals: ReferralItem[] = [];

  constructor() {
    this.loadFromStorage();
    this.runOverdueCheck();
  }

  private loadFromStorage() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        this.referrals = JSON.parse(stored);
      } else {
        this.referrals = INITIAL_REFERRALS;
        this.saveToStorage();
      }
    } catch {
      this.referrals = INITIAL_REFERRALS;
    }
  }

  private saveToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.referrals));
    } catch {
      // storage unavailable fallback
    }
  }

  /**
   * Evaluates all open referrals against their urgency SLA windows and updates overdue flags.
   */
  public runOverdueCheck(): void {
    const now = Date.now();
    let updated = false;

    this.referrals.forEach((ref) => {
      if (ref.stage === 'COMPLETED' || ref.stage === 'CANCELLED') {
        if (ref.isOverdue) {
          ref.isOverdue = false;
          ref.overdueHours = 0;
          updated = true;
        }
        return;
      }

      const urgencyCfg = URGENCY_CONFIGS[ref.urgency] || URGENCY_CONFIGS.ROUTINE;
      const createdTime = new Date(ref.createdAt).getTime();
      const elapsedHours = (now - createdTime) / (3600 * 1000);

      if (elapsedHours > urgencyCfg.maxHours) {
        const calculatedHours = Math.round((elapsedHours - urgencyCfg.maxHours) * 10) / 10;
        if (!ref.isOverdue || ref.overdueHours !== calculatedHours) {
          ref.isOverdue = true;
          ref.overdueHours = calculatedHours;
          updated = true;
        }
      } else {
        if (ref.isOverdue) {
          ref.isOverdue = false;
          ref.overdueHours = 0;
          updated = true;
        }
      }
    });

    if (updated) {
      this.saveToStorage();
    }
  }

  /**
   * Returns all referrals after refreshing overdue SLA status.
   */
  public getAllReferrals(): ReferralItem[] {
    this.runOverdueCheck();
    return [...this.referrals];
  }

  /**
   * Filters referrals by pipeline category and search query.
   */
  public filterReferrals(
    referrals: ReferralItem[],
    filter: ReferralFilterType,
    searchQuery: string = ''
  ): ReferralItem[] {
    return filterReferrals(referrals, filter, searchQuery);
  }

  /**
   * Computes summary pipeline KPI counts for a set of referrals.
   */
  public getSummaryStats(referrals: ReferralItem[]): ReferralSummaryStats {
    return getSummaryStats(referrals);
  }

  /**
   * Finds a referral by token or ID (case-insensitive).
   */
  public getReferralById(id: string): ReferralItem | undefined {
    this.runOverdueCheck();
    const cleanId = id.trim().toUpperCase();
    return this.referrals.find((r) => r.id.toUpperCase() === cleanId);
  }

  /**
   * Finds a referral by its unique referral token (case-insensitive).
   */
  public getReferralByToken(token: string): ReferralItem | undefined {
    return this.getReferralById(token);
  }

  /**
   * Returns all referrals associated with a given patient ID after refreshing overdue status.
   */
  public getReferralsByPatientId(patientId: string): ReferralItem[] {
    this.runOverdueCheck();
    return this.referrals.filter((r) => r.patientId === patientId);
  }

  /**
   * Creates a new referral slip with initial stage history and patient notification log.
   */
  public createReferral(data: Omit<ReferralItem, 'id' | 'createdAt' | 'updatedAt' | 'stageHistory' | 'isOverdue' | 'reminders'>): ReferralItem {
    const token = generateReferralToken();
    const nowIso = new Date().toISOString();

    const initialHistoryItem: StageHistoryItem = {
      stage: 'CREATED',
      timestamp: 'Just now',
      locationEn: data.referringFacilityEn,
      notesEn: `Digital referral token ${token} generated.`,
    };

    const newRef: ReferralItem = {
      ...data,
      id: token,
      stage: 'CREATED',
      createdAt: nowIso,
      updatedAt: nowIso,
      stageHistory: [initialHistoryItem],
      isOverdue: false,
      reminders: [
        {
          id: `REM-${Date.now()}`,
          timestamp: 'Just now',
          recipient: 'PATIENT',
          recipientName: data.patientNameEn,
          channel: 'SMS',
          messageEn: `Referral token ${token} generated for ${data.targetHospitalNameEn}.`,
          status: 'DELIVERED',
        },
      ],
    };

    this.referrals = [newRef, ...this.referrals];
    this.saveToStorage();
    return newRef;
  }

  /**
   * Transitions a referral to a new stage and appends an audit history entry.
   */
  public updateStage(
    referralId: string,
    newStage: ReferralStage,
    notesEn: string = ''
  ): ReferralItem | null {
    const ref = this.referrals.find((r) => r.id === referralId);
    if (!ref) return null;

    ref.stage = newStage;
    ref.updatedAt = new Date().toISOString();

    if (newStage === 'COMPLETED') {
      ref.isOverdue = false;
    }

    const newHistoryItem: StageHistoryItem = {
      stage: newStage,
      timestamp: 'Just now',
      locationEn: ref.targetHospitalNameEn,
      notesEn: notesEn || `Stage updated to: ${STAGE_CONFIGS[newStage]?.labelEn || newStage}`,
    };

    ref.stageHistory.push(newHistoryItem);
    this.saveToStorage();
    return ref;
  }

  /**
   * Records receiving-specialist counter-referral feedback and marks the referral COMPLETED.
   */
  public addDoctorFeedback(referralId: string, feedback: Omit<DoctorFeedbackData, 'id' | 'date'>): ReferralItem | null {
    const ref = this.referrals.find((r) => r.id === referralId);
    if (!ref) return null;

    ref.feedback = {
      ...feedback,
      id: `FB-${Date.now()}`,
      date: 'Today',
    };
    ref.stage = 'COMPLETED';
    ref.isOverdue = false;
    ref.updatedAt = new Date().toISOString();

    ref.stageHistory.push({
      stage: 'COMPLETED',
      timestamp: 'Today',
      locationEn: feedback.receivingHospital,
      notesEn: 'Specialist feedback and counter-referral synchronized with EHR.',
    });

    this.saveToStorage();
    return ref;
  }

  /**
   * Logs an automated SMS/app reminder for a patient, ASHA worker, or receiving hospital.
   */
  public triggerReminder(referralId: string, recipient: 'PATIENT' | 'ASHA' | 'HOSPITAL', customMsgEn?: string): ReminderEntry | null {
    const ref = this.referrals.find((r) => r.id === referralId);
    if (!ref) return null;

    const recipientName = recipient === 'PATIENT' ? ref.patientNameEn : recipient === 'ASHA' ? (ref.ashaName || 'ASHA Worker') : ref.targetHospitalNameEn;

    const reminder: ReminderEntry = {
      id: `REM-${Date.now()}`,
      timestamp: 'Just now',
      recipient,
      recipientName,
      channel: 'SMS',
      messageEn: customMsgEn || `Alert: Referral token ${ref.id} status is ${STAGE_CONFIGS[ref.stage]?.labelEn}. Please take urgent action.`,
      status: 'DELIVERED',
    };

    ref.reminders.unshift(reminder);
    this.saveToStorage();
    return reminder;
  }

  /**
   * Resets the referral store to initial seed fixtures.
   */
  public resetToDefaults(): void {
    this.referrals = INITIAL_REFERRALS;
    this.saveToStorage();
  }
}

export const referralService = new ReferralService();
