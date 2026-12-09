// Risk Engine & High-Risk Patient Tracking Service — Rural Health Surveillance
// Implements clinical protocols for Maternal ANC, Neonates, NCDs, TB DOTS, Malnutrition, and Mental Health

import {
  ESCALATION_OVERDUE_DAY_THRESHOLDS,
  HIGH_RISK_STORAGE_KEY,
  RISK_URGENCY_DAY_THRESHOLDS,
} from '../config/constants';

export type ClinicalRiskCategory =
  | 'PREGNANT'
  | 'NEWBORN'
  | 'DIABETES'
  | 'HYPERTENSION'
  | 'TUBERCULOSIS'
  | 'MENTAL_HEALTH'
  | 'MALNUTRITION';

export type RiskUrgencyTier = 'OVERDUE' | 'DUE_TODAY' | 'DUE_SOON' | 'DUE_WEEK' | 'ON_TRACK';

export type EscalationLevel = 'NONE' | 'ASHA_ALERT' | 'MO_ALERT' | 'DHO_CRITICAL';

export interface HomeVisitLog {
  id: string;
  visitDate: string;
  visitedBy: string;
  role: 'ASHA' | 'ANM' | 'Medical Officer';
  vitals: {
    bp?: string;
    bloodGlucose?: string;
    weightKg?: number;
    hbGdl?: number;
    muacMm?: number;
    spo2?: number;
    tempF?: number;
  };
  medicineAdherence: 'FULL' | 'PARTIAL' | 'MISSED';
  dangerSignsObserved: string[];
  clinicalObservationsEn: string;
  actionTakenEn: string;
  nextScheduledVisit: string;
}

export interface HighRiskPatient {
  id: string;
  abhaId: string;
  nameEn: string;
  age: number;
  gender: 'Female' | 'Male' | 'Other';
  phone: string;
  village: string;
  block: string;
  district: string;
  category: ClinicalRiskCategory;
  categoryLabelEn: string;
  severity: 'MODERATE' | 'HIGH' | 'CRITICAL';
  clinicalRiskFactorsEn: string[];
  dangerSignsEn: string[];
  assignedAshaName: string;
  assignedAshaPhone: string;
  assignedPhcName: string;
  assignedDoctorName: string;
  registrationDate: string;
  lastVisitDate: string;
  nextFollowUpDate: string;
  daysOverdue: number;
  urgency: RiskUrgencyTier;
  escalationLevel: EscalationLevel;
  adherencePercentage: number;
  status: 'ACTIVE' | 'STABILIZED' | 'TRANSFERRED' | 'DELIVERED';
  vitalsSnapshot: {
    bp?: string;
    bloodSugar?: string;
    hb?: string;
    weight?: string;
    muacMm?: number;
    gestationalAgeWeeks?: number;
    eddDate?: string;
    spo2?: number;
  };
  visitsHistory: HomeVisitLog[];
  escalationNotes?: string;
}

/**
 * Evaluates follow-up urgency tier and overdue day count against the current local date.
 * Supports both `YYYY-MM-DD` date strings and ISO timestamps.
 *
 * @param nextFollowUpDateStr - Scheduled follow-up date string.
 * @returns Computed urgency tier and number of overdue days.
 */
export function evaluateUrgencyTier(nextFollowUpDateStr: string): { urgency: RiskUrgencyTier; daysOverdue: number } {
  if (!nextFollowUpDateStr) return { urgency: 'ON_TRACK', daysOverdue: 0 };

  let targetDate: Date;
  const isoDateOnlyMatch = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(nextFollowUpDateStr.trim());
  if (isoDateOnlyMatch) {
    const year = Number(isoDateOnlyMatch[1]);
    const month = Number(isoDateOnlyMatch[2]);
    const day = Number(isoDateOnlyMatch[3]);
    if (!year || !month) return { urgency: 'ON_TRACK', daysOverdue: 0 };
    targetDate = new Date(year, month - 1, day || 1);
  } else {
    targetDate = new Date(nextFollowUpDateStr);
    if (Number.isNaN(targetDate.getTime())) {
      return { urgency: 'ON_TRACK', daysOverdue: 0 };
    }
  }
  targetDate.setHours(0, 0, 0, 0);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const diffTime = targetDate.getTime() - today.getTime();
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return { urgency: 'OVERDUE', daysOverdue: Math.abs(diffDays) };
  } else if (diffDays === 0) {
    return { urgency: 'DUE_TODAY', daysOverdue: 0 };
  } else if (diffDays <= RISK_URGENCY_DAY_THRESHOLDS.DUE_SOON_MAX_DAYS) {
    return { urgency: 'DUE_SOON', daysOverdue: 0 };
  } else if (diffDays <= RISK_URGENCY_DAY_THRESHOLDS.DUE_WEEK_MAX_DAYS) {
    return { urgency: 'DUE_WEEK', daysOverdue: 0 };
  } else {
    return { urgency: 'ON_TRACK', daysOverdue: 0 };
  }
}

/**
 * Determines the required escalation tier based on overdue days and clinical severity.
 *
 * @param daysOverdue - Number of days past the scheduled follow-up date.
 * @param severity - Baseline patient risk severity.
 * @returns Target clinical escalation level.
 */
export function evaluateEscalationLevel(daysOverdue: number, severity: 'MODERATE' | 'HIGH' | 'CRITICAL'): EscalationLevel {
  if (daysOverdue <= 0) return 'NONE';
  if (severity === 'CRITICAL' || daysOverdue >= ESCALATION_OVERDUE_DAY_THRESHOLDS.DHO_CRITICAL_MIN_DAYS) {
    return 'DHO_CRITICAL';
  }
  if (daysOverdue >= ESCALATION_OVERDUE_DAY_THRESHOLDS.MO_ALERT_MIN_DAYS) {
    return 'MO_ALERT';
  }
  return 'ASHA_ALERT';
}

export const INITIAL_HIGH_RISK_REGISTRY: HighRiskPatient[] = [
  {
    id: 'HRP-001',
    abhaId: 'HW-24-00000001',
    nameEn: 'Sunita Ramchandra Jadhav',
    age: 28,
    gender: 'Female',
    phone: '9822304912',
    village: 'Vadgaon',
    block: 'Shirur',
    district: 'Central District',
    category: 'PREGNANT',
    categoryLabelEn: 'High-Risk Pregnancy (ANC)',
    severity: 'HIGH',
    clinicalRiskFactorsEn: [
      'Gestational Age: 29 Weeks (7th Month)',
      'Moderate Nutritional Anemia (Hb 10.2 g/dL)',
      'Previous Cesarean Delivery in 2021',
      'Borderline Blood Pressure 132/86 mmHg'
    ],
    dangerSignsEn: ['Headache or visual blurring', 'Decreased fetal movement', 'Pedal edema'],
    assignedAshaName: 'Suman Tai Patil',
    assignedAshaPhone: '9423180912',
    assignedPhcName: 'PHC Shirur',
    assignedDoctorName: 'Dr. Meera Deshmukh (MO)',
    registrationDate: '2024-01-10',
    lastVisitDate: '2024-06-02',
    nextFollowUpDate: '2024-06-19',
    daysOverdue: 0,
    urgency: 'DUE_SOON',
    escalationLevel: 'NONE',
    adherencePercentage: 88,
    status: 'ACTIVE',
    vitalsSnapshot: {
      bp: '130/84 mmHg',
      hb: '10.2 g/dL',
      weight: '58.5 kg',
      gestationalAgeWeeks: 29,
      eddDate: '2024-08-30'
    },
    visitsHistory: [
      {
        id: 'VST-101',
        visitDate: '2024-06-02',
        visitedBy: 'Suman Tai Patil',
        role: 'ASHA',
        vitals: { bp: '130/84', weightKg: 58.5, hbGdl: 10.2 },
        medicineAdherence: 'FULL',
        dangerSignsObserved: [],
        clinicalObservationsEn: 'Fetal heart sound regular (142 bpm). IFA tablets consumed daily with lemon water.',
        actionTakenEn: 'Reinforced diet: green leafy vegetables, jaggery and groundnuts. Scheduled USG at RH Khed.',
        nextScheduledVisit: '2024-06-19'
      }
    ]
  },
  {
    id: 'HRP-002',
    abhaId: 'HW-24-00000002',
    nameEn: 'Mahadev Vitthal Patil',
    age: 58,
    gender: 'Male',
    phone: '9822450119',
    village: 'Vadgaon',
    block: 'Shirur',
    district: 'Central District',
    category: 'DIABETES',
    categoryLabelEn: 'Uncontrolled Type 2 Diabetes & HTN',
    severity: 'CRITICAL',
    clinicalRiskFactorsEn: [
      'Random Blood Sugar 380 mg/dL (Severely elevated)',
      'Grade 2 Essential Hypertension (158/98 mmHg)',
      'Early Diabetic Neuropathy with numbness in right foot',
      'Irregular medication compliance over past 3 weeks'
    ],
    dangerSignsEn: ['Fasting sugar > 250 mg/dL', 'Foot wound or blister', 'Chest discomfort'],
    assignedAshaName: 'Suman Tai Patil',
    assignedAshaPhone: '9423180912',
    assignedPhcName: 'PHC Shirur',
    assignedDoctorName: 'Dr. Meera Deshmukh (MO)',
    registrationDate: '2023-11-15',
    lastVisitDate: '2024-05-20',
    nextFollowUpDate: '2024-06-10',
    daysOverdue: 8,
    urgency: 'OVERDUE',
    escalationLevel: 'DHO_CRITICAL',
    adherencePercentage: 45,
    status: 'ACTIVE',
    vitalsSnapshot: {
      bp: '158/98 mmHg',
      bloodSugar: '380 mg/dL',
      weight: '74 kg'
    },
    visitsHistory: [
      {
        id: 'VST-102',
        visitDate: '2024-05-20',
        visitedBy: 'Suman Tai Patil',
        role: 'ASHA',
        vitals: { bp: '158/98', bloodGlucose: '380', weightKg: 74 },
        medicineAdherence: 'PARTIAL',
        dangerSignsObserved: ['Tingling in lower extremities'],
        clinicalObservationsEn: 'Patient missed 10 doses of Metformin. Complaining of thirst and frequent urination.',
        actionTakenEn: 'Advised immediate doctor visit. Re-issued 7-day pill organizer box.',
        nextScheduledVisit: '2024-06-10'
      }
    ],
    escalationNotes: 'Day 8 Overdue: Escalated to Medical Officer Dr. Thorat. Urgent home visit team dispatched.'
  },
  {
    id: 'HRP-003',
    abhaId: 'HW-24-00000003',
    nameEn: 'Rukmini Baban Shinde',
    age: 42,
    gender: 'Female',
    phone: '9822661820',
    village: 'Vadgaon',
    block: 'Shirur',
    district: 'Central District',
    category: 'TUBERCULOSIS',
    categoryLabelEn: 'Pulmonary TB (DOTS Category 1)',
    severity: 'HIGH',
    clinicalRiskFactorsEn: [
      'Microbiologically confirmed Pulmonary TB (CBNAAT Positive)',
      'Intensive Phase Month 2',
      'Weight loss of 4 kg over last month (current weight 41 kg)',
      'Requires daily direct-observed therapy'
    ],
    dangerSignsEn: ['Hemoptysis (blood in cough)', 'Persistent high fever', 'Jaundice / yellow eyes'],
    assignedAshaName: 'Suman Tai Patil',
    assignedAshaPhone: '9423180912',
    assignedPhcName: 'PHC Shirur',
    assignedDoctorName: 'Dr. Vikas Thorat (TB Officer)',
    registrationDate: '2024-04-05',
    lastVisitDate: '2024-06-16',
    nextFollowUpDate: '2024-06-18',
    daysOverdue: 0,
    urgency: 'DUE_TODAY',
    escalationLevel: 'NONE',
    adherencePercentage: 96,
    status: 'ACTIVE',
    vitalsSnapshot: {
      bp: '112/72 mmHg',
      weight: '41 kg',
      spo2: 97
    },
    visitsHistory: [
      {
        id: 'VST-103',
        visitDate: '2024-06-16',
        visitedBy: 'Suman Tai Patil',
        role: 'ASHA',
        vitals: { bp: '112/72', weightKg: 41, spo2: 97 },
        medicineAdherence: 'FULL',
        dangerSignsObserved: [],
        clinicalObservationsEn: 'Consumed 4-FDC blister under direct observation. Appetite slightly improved.',
        actionTakenEn: 'Nikshay Poshan Yojana Rs. 500 nutritional incentive verified in bank account.',
        nextScheduledVisit: '2024-06-18'
      }
    ]
  },
  {
    id: 'HRP-004',
    abhaId: 'HW-24-00000004',
    nameEn: 'Sharda Dattatray Pawar',
    age: 23,
    gender: 'Female',
    phone: '9822774901',
    village: 'Takli',
    block: 'Shirur',
    district: 'Central District',
    category: 'PREGNANT',
    categoryLabelEn: 'Severe Pre-Eclampsia in Primigravida',
    severity: 'CRITICAL',
    clinicalRiskFactorsEn: [
      'Primigravida 34 Weeks gestation',
      'Blood pressure severely high at 154/102 mmHg',
      'Urine Albumin: 2+ (Significant proteinuria)',
      'Marked bilateral pedal and facial edema'
    ],
    dangerSignsEn: ['Severe epigastric pain', 'Persistent frontal headache', 'Visual flashes / scotoma'],
    assignedAshaName: 'Chhaya Shinde',
    assignedAshaPhone: '9423991200',
    assignedPhcName: 'Sub-Centre Takli',
    assignedDoctorName: 'Dr. Sanjay Kale (Gynecologist)',
    registrationDate: '2024-02-12',
    lastVisitDate: '2024-06-14',
    nextFollowUpDate: '2024-06-17',
    daysOverdue: 2,
    urgency: 'OVERDUE',
    escalationLevel: 'ASHA_ALERT',
    adherencePercentage: 70,
    status: 'ACTIVE',
    vitalsSnapshot: {
      bp: '154/102 mmHg',
      weight: '62 kg',
      gestationalAgeWeeks: 34,
      eddDate: '2024-07-28'
    },
    visitsHistory: [
      {
        id: 'VST-104',
        visitDate: '2024-06-14',
        visitedBy: 'Chhaya Shinde',
        role: 'ANM',
        vitals: { bp: '154/102', weightKg: 62 },
        medicineAdherence: 'PARTIAL',
        dangerSignsObserved: ['Pedal edema', 'Frontal headache'],
        clinicalObservationsEn: 'High BP recorded on two separate readings 4 hours apart. Facial puffiness present.',
        actionTakenEn: 'Labetalol 100mg given. Emergency referral token generated for Central District Hospital.',
        nextScheduledVisit: '2024-06-17'
      }
    ],
    escalationNotes: 'Day 2 Overdue: ASHA Chhaya instructed to escort patient via 108 ambulance to Central District Hospital.'
  },
  {
    id: 'HRP-005',
    abhaId: 'HW-24-00000005',
    nameEn: 'Aniket Nilesh Bhosale (Infant)',
    age: 1,
    gender: 'Male',
    phone: '9822883311',
    village: 'Vadgaon',
    block: 'Shirur',
    district: 'Central District',
    category: 'NEWBORN',
    categoryLabelEn: 'Low Birth Weight & Immunization Defaulter',
    severity: 'HIGH',
    clinicalRiskFactorsEn: [
      'Age: 10 Months',
      'Birth weight: 1.9 kg (Severe LBW)',
      'Missed Pentavalent 3 and MR 1st dose by 45 days',
      'Weight for age below -2 SD (Moderate underweight)'
    ],
    dangerSignsEn: ['Inability to feed/breastfeed', 'Chest indrawing during breathing', 'Lethargy'],
    assignedAshaName: 'Suman Tai Patil',
    assignedAshaPhone: '9423180912',
    assignedPhcName: 'PHC Shirur',
    assignedDoctorName: 'Dr. Meera Deshmukh (MO)',
    registrationDate: '2023-08-20',
    lastVisitDate: '2024-05-28',
    nextFollowUpDate: '2024-06-12',
    daysOverdue: 6,
    urgency: 'OVERDUE',
    escalationLevel: 'MO_ALERT',
    adherencePercentage: 60,
    status: 'ACTIVE',
    vitalsSnapshot: {
      weight: '6.8 kg',
      muacMm: 122
    },
    visitsHistory: [
      {
        id: 'VST-105',
        visitDate: '2024-05-28',
        visitedBy: 'Suman Tai Patil',
        role: 'ASHA',
        vitals: { weightKg: 6.8, muacMm: 122 },
        medicineAdherence: 'PARTIAL',
        dangerSignsObserved: [],
        clinicalObservationsEn: 'Child is playful but pale. Family migrated temporarily causing missed vaccines.',
        actionTakenEn: 'Counselled mother to attend Wednesday VHND session for catch-up immunization.',
        nextScheduledVisit: '2024-06-12'
      }
    ],
    escalationNotes: 'Day 6 Overdue: Medical Officer alert issued to coordinate catch-up immunization home visit.'
  },
  {
    id: 'HRP-006',
    abhaId: 'HW-24-00000006',
    nameEn: 'Shantabai Pandurang Gawli',
    age: 65,
    gender: 'Female',
    phone: '9822995544',
    village: 'Mandavgan',
    block: 'Shirur',
    district: 'Central District',
    category: 'HYPERTENSION',
    categoryLabelEn: 'Cardiovascular Disease & Severe HTN',
    severity: 'MODERATE',
    clinicalRiskFactorsEn: [
      'Hypertensive Heart Disease for 8 years',
      'History of Angina pectoris in 2022',
      'Current BP: 148/92 mmHg on Amlodipine + Atenolol',
      'High salt intake in diet'
    ],
    dangerSignsEn: ['Sudden chest heaviness radiating to left arm', 'Severe shortness of breath', 'Syncope'],
    assignedAshaName: 'Rekha Shinde',
    assignedAshaPhone: '9423554411',
    assignedPhcName: 'PHC Mandavgan',
    assignedDoctorName: 'Dr. Meera Deshmukh (MO)',
    registrationDate: '2023-05-18',
    lastVisitDate: '2024-06-05',
    nextFollowUpDate: '2024-06-25',
    daysOverdue: 0,
    urgency: 'DUE_WEEK',
    escalationLevel: 'NONE',
    adherencePercentage: 92,
    status: 'ACTIVE',
    vitalsSnapshot: {
      bp: '148/92 mmHg',
      weight: '64 kg'
    },
    visitsHistory: [
      {
        id: 'VST-106',
        visitDate: '2024-06-05',
        visitedBy: 'Rekha Shinde',
        role: 'ASHA',
        vitals: { bp: '148/92', weightKg: 64 },
        medicineAdherence: 'FULL',
        dangerSignsObserved: [],
        clinicalObservationsEn: 'Regular with Amlodipine 5mg morning dose. Advised reducing salt intake.',
        actionTakenEn: 'Refilled 30-day supply from PHC Mandavgan drug counter.',
        nextScheduledVisit: '2024-06-25'
      }
    ]
  },
  {
    id: 'HRP-007',
    abhaId: 'HW-24-00000007',
    nameEn: 'Vitthal Tukaram More',
    age: 49,
    gender: 'Male',
    phone: '9822119933',
    village: 'Ranjangaon',
    block: 'Shirur',
    district: 'Central District',
    category: 'MENTAL_HEALTH',
    categoryLabelEn: 'Severe Depressive Disorder & Epilepsy',
    severity: 'HIGH',
    clinicalRiskFactorsEn: [
      'Generalized tonic-clonic seizures since 2018',
      'On Sodium Valproate 300mg BD',
      'High risk of seizure recurrence if medicine defaulted',
      'Severe depressive mood episodes with insomnia'
    ],
    dangerSignsEn: ['Cluster seizures (>2 in 24 hours)', 'Status epilepticus', 'Suicidal ideation'],
    assignedAshaName: 'Anita Gade',
    assignedAshaPhone: '9423887722',
    assignedPhcName: 'PHC Ranjangaon',
    assignedDoctorName: 'Dr. Sanjay Kale (Psychiatrist Tele-link)',
    registrationDate: '2023-09-10',
    lastVisitDate: '2024-06-08',
    nextFollowUpDate: '2024-06-22',
    daysOverdue: 0,
    urgency: 'DUE_WEEK',
    escalationLevel: 'NONE',
    adherencePercentage: 85,
    status: 'ACTIVE',
    vitalsSnapshot: {
      bp: '124/80 mmHg',
      weight: '68 kg'
    },
    visitsHistory: [
      {
        id: 'VST-107',
        visitDate: '2024-06-08',
        visitedBy: 'Anita Gade',
        role: 'ASHA',
        vitals: { bp: '124/80', weightKg: 68 },
        medicineAdherence: 'FULL',
        dangerSignsObserved: [],
        clinicalObservationsEn: 'No seizure episode in last 45 days. Sleep cycle improved to 6 hours.',
        actionTakenEn: 'Tele-consultation review completed with Psychiatrist Dr. Sanjay Kale.',
        nextScheduledVisit: '2024-06-22'
      }
    ]
  },
  {
    id: 'HRP-008',
    abhaId: 'HW-24-00000008',
    nameEn: 'Meena Laxman Waghmare (Toddler)',
    age: 2,
    gender: 'Female',
    phone: '9822332211',
    village: 'Vadgaon',
    block: 'Shirur',
    district: 'Central District',
    category: 'MALNUTRITION',
    categoryLabelEn: 'Severe Acute Malnutrition (Pediatric SAM)',
    severity: 'CRITICAL',
    clinicalRiskFactorsEn: [
      'Age: 22 Months',
      'Mid-Upper Arm Circumference (MUAC): 112 mm (Red Zone < 115mm)',
      'Bilateral pitting pedal edema present',
      'Weight-for-Height Z-score < -3 SD'
    ],
    dangerSignsEn: ['Loss of appetite', 'Severe watery diarrhea', 'Hypothermia / Cold extremities'],
    assignedAshaName: 'Suman Tai Patil',
    assignedAshaPhone: '9423180912',
    assignedPhcName: 'PHC Shirur',
    assignedDoctorName: 'Dr. Meera Deshmukh (MO / NRC Link)',
    registrationDate: '2024-03-01',
    lastVisitDate: '2024-06-11',
    nextFollowUpDate: '2024-06-18',
    daysOverdue: 0,
    urgency: 'DUE_TODAY',
    escalationLevel: 'NONE',
    adherencePercentage: 90,
    status: 'ACTIVE',
    vitalsSnapshot: {
      weight: '7.1 kg',
      muacMm: 112
    },
    visitsHistory: [
      {
        id: 'VST-108',
        visitDate: '2024-06-11',
        visitedBy: 'Suman Tai Patil',
        role: 'ASHA',
        vitals: { weightKg: 7.1, muacMm: 112 },
        medicineAdherence: 'FULL',
        dangerSignsObserved: ['Mild pedal edema'],
        clinicalObservationsEn: 'Child tolerating Therapeutic Nutrition Paste (RUTF). Mother administering 3 packets daily.',
        actionTakenEn: 'Scheduled 14-day Nutrition Rehabilitation Center (NRC) admission at RH Khed.',
        nextScheduledVisit: '2024-06-18'
      }
    ]
  }
];

/**
 * Service for managing the high-risk patient surveillance registry, home visit logs, and escalations.
 */
export const RiskEngineService = {
  /**
   * Returns all high-risk patients with dynamically recomputed urgency and escalation tiers.
   */
  getPatients(): HighRiskPatient[] {
    try {
      const stored = localStorage.getItem(HIGH_RISK_STORAGE_KEY);
      if (stored) {
        const parsed: HighRiskPatient[] = JSON.parse(stored);
        return parsed.map(p => {
          const { urgency, daysOverdue } = evaluateUrgencyTier(p.nextFollowUpDate);
          const escalation = evaluateEscalationLevel(daysOverdue, p.severity);
          return {
            ...p,
            urgency,
            daysOverdue,
            escalationLevel: escalation
          };
        });
      }
    } catch {
      // ignore
    }
    const fresh = INITIAL_HIGH_RISK_REGISTRY.map(p => {
      const { urgency, daysOverdue } = evaluateUrgencyTier(p.nextFollowUpDate);
      const escalation = evaluateEscalationLevel(daysOverdue, p.severity);
      return { ...p, urgency, daysOverdue, escalationLevel: escalation };
    });
    this.savePatients(fresh);
    return fresh;
  },

  /**
   * Persists the high-risk patient registry to localStorage.
   */
  savePatients(patients: HighRiskPatient[]) {
    try {
      localStorage.setItem(HIGH_RISK_STORAGE_KEY, JSON.stringify(patients));
    } catch {
      // ignore
    }
  },

  /**
   * Finds a patient in the high-risk registry by internal ID or ABHA ID.
   */
  getPatientById(id: string): HighRiskPatient | undefined {
    return this.getPatients().find(p => p.id === id || p.abhaId === id);
  },

  /**
   * Logs an ASHA/ANM/MO home visit, updates adherence and vitals snapshot, and recalculates urgency.
   */
  logHomeVisit(
    patientId: string,
    visitData: {
      visitedBy: string;
      role: 'ASHA' | 'ANM' | 'Medical Officer';
      vitals: HomeVisitLog['vitals'];
      medicineAdherence: 'FULL' | 'PARTIAL' | 'MISSED';
      dangerSignsObserved: string[];
      observationsEn: string;
      actionTakenEn: string;
      nextScheduledDate: string;
    }
  ): HighRiskPatient | null {
    const patients = this.getPatients();
    const index = patients.findIndex(p => p.id === patientId);
    if (index === -1) return null;

    const todayStr = new Date().toISOString().split('T')[0];
    const newLog: HomeVisitLog = {
      id: `VST-${Date.now().toString().slice(-4)}`,
      visitDate: todayStr,
      visitedBy: visitData.visitedBy,
      role: visitData.role,
      vitals: visitData.vitals,
      medicineAdherence: visitData.medicineAdherence,
      dangerSignsObserved: visitData.dangerSignsObserved,
      clinicalObservationsEn: visitData.observationsEn,
      actionTakenEn: visitData.actionTakenEn,
      nextScheduledVisit: visitData.nextScheduledDate
    };

    const target = patients[index];
    const updatedVisits = [newLog, ...(target.visitsHistory || [])];

    const fullCount = updatedVisits.filter(v => v.medicineAdherence === 'FULL').length;
    const newAdherence = Math.round((fullCount / updatedVisits.length) * 100);

    const { urgency, daysOverdue } = evaluateUrgencyTier(visitData.nextScheduledDate);

    target.visitsHistory = updatedVisits;
    target.lastVisitDate = todayStr;
    target.nextFollowUpDate = visitData.nextScheduledDate;
    target.adherencePercentage = newAdherence;
    target.daysOverdue = daysOverdue;
    target.urgency = urgency;
    target.escalationLevel = evaluateEscalationLevel(daysOverdue, target.severity);

    if (visitData.vitals.bp) target.vitalsSnapshot.bp = `${visitData.vitals.bp} mmHg`;
    if (visitData.vitals.bloodGlucose) target.vitalsSnapshot.bloodSugar = `${visitData.vitals.bloodGlucose} mg/dL`;
    if (visitData.vitals.weightKg) target.vitalsSnapshot.weight = `${visitData.vitals.weightKg} kg`;
    if (visitData.vitals.muacMm) target.vitalsSnapshot.muacMm = visitData.vitals.muacMm;
    if (visitData.vitals.hbGdl) target.vitalsSnapshot.hb = `${visitData.vitals.hbGdl} g/dL`;

    patients[index] = target;
    this.savePatients(patients);
    return target;
  },

  /**
   * Registers a new high-risk patient into the surveillance cohort.
   */
  flagNewPatient(newPatientData: Omit<HighRiskPatient, 'id' | 'daysOverdue' | 'urgency' | 'escalationLevel' | 'visitsHistory'>): HighRiskPatient {
    const patients = this.getPatients();
    const newId = `HRP-${(patients.length + 1).toString().padStart(3, '0')}`;
    const { urgency, daysOverdue } = evaluateUrgencyTier(newPatientData.nextFollowUpDate);
    const escalation = evaluateEscalationLevel(daysOverdue, newPatientData.severity);

    const fullPatient: HighRiskPatient = {
      ...newPatientData,
      id: newId,
      daysOverdue,
      urgency,
      escalationLevel: escalation,
      visitsHistory: []
    };

    patients.unshift(fullPatient);
    this.savePatients(patients);
    return fullPatient;
  },

  /**
   * Updates the clinical escalation level and notes for a patient.
   */
  escalatePatient(patientId: string, level: EscalationLevel, notes: string): HighRiskPatient | null {
    const patients = this.getPatients();
    const index = patients.findIndex(p => p.id === patientId);
    if (index === -1) return null;

    patients[index].escalationLevel = level;
    patients[index].escalationNotes = notes;
    this.savePatients(patients);
    return patients[index];
  },

  /**
   * Computes cohort-wide surveillance KPIs and category breakdown counts.
   */
  getAnalytics() {
    const patients = this.getPatients();
    const total = patients.length;
    const overdue = patients.filter(p => p.urgency === 'OVERDUE').length;
    const dueToday = patients.filter(p => p.urgency === 'DUE_TODAY').length;
    const critical = patients.filter(p => p.severity === 'CRITICAL').length;
    const avgAdherence = Math.round(patients.reduce((acc, p) => acc + p.adherencePercentage, 0) / (total || 1));

    const categoryCounts: Record<ClinicalRiskCategory, number> = {
      PREGNANT: 0,
      NEWBORN: 0,
      DIABETES: 0,
      HYPERTENSION: 0,
      TUBERCULOSIS: 0,
      MENTAL_HEALTH: 0,
      MALNUTRITION: 0
    };

    patients.forEach(p => {
      if (categoryCounts[p.category] !== undefined) {
        categoryCounts[p.category]++;
      }
    });

    return {
      total,
      overdue,
      dueToday,
      critical,
      avgAdherence,
      categoryCounts
    };
  }
};
