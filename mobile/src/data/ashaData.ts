/**
 * Authoritative ASHA Community Module Data & Catalog
 * HealthWay Native Mobile Platform - Features 26-28
 */

export interface VillageBeatInfo {
  villageName: string;
  totalHouseholds: number;
  surveyedHouseholds: number;
  block: string;
  district: string;
  subCenterName: string;
  subCenterId: string;
}

export const NORTH_VILLAGE_BEAT: VillageBeatInfo = {
  villageName: 'Greenfield',
  totalHouseholds: 142,
  surveyedHouseholds: 138,
  block: 'North Block',
  district: 'Central District',
  subCenterName: 'Sub-Centre North',
  subCenterId: 'FAC007',
};

export interface PregnantBeneficiary {
  id: string;
  name: string;
  age: number;
  trimester: 1 | 2 | 3;
  gestationalAgeWeeks: number;
  gravida: string;
  phone: string;
  isHighRisk: boolean;
  dangerReason?: string;
  village: string;
  pada?: string;
  lastVisitDate: string;
  nextVisitDate: string;
  bpLatest?: string;
}

export const INITIAL_PREGNANT_ROSTER: PregnantBeneficiary[] = [
  {
    id: 'PT-ANC-KAVITA',
    name: 'Kavita Shinde',
    age: 24,
    trimester: 2,
    gestationalAgeWeeks: 20,
    gravida: 'G1P0',
    phone: '+91 98220 11223',
    isHighRisk: false,
    village: 'Greenfield',
    pada: 'Bazaar Galli',
    lastVisitDate: '2026-08-28',
    nextVisitDate: '2026-09-18',
    bpLatest: '118/76',
  },
  {
    id: 'PT-ANC-POOJA',
    name: 'Pooja Jadhav',
    age: 26,
    trimester: 3,
    gestationalAgeWeeks: 34,
    gravida: 'G2P1',
    phone: '+91 98220 99887',
    isHighRisk: true,
    dangerReason: 'Severe PIH',
    village: 'Greenfield',
    pada: 'Gaikwad Pada',
    lastVisitDate: '2026-09-04',
    nextVisitDate: '2026-09-11',
    bpLatest: '168/108',
  },
  {
    id: 'PT-ANC-SUNITA',
    name: 'Sunita Ramchandra Jadhav',
    age: 28,
    trimester: 2,
    gestationalAgeWeeks: 22,
    gravida: 'G2P1',
    phone: '+91 98220 12345',
    isHighRisk: false,
    village: 'Greenfield',
    pada: 'Gaikwad Pada',
    lastVisitDate: '2026-09-05',
    nextVisitDate: '2026-09-19',
    bpLatest: '124/82',
  },
];

export interface ImmunizationDueItem {
  id: string;
  childName: string;
  motherName: string;
  age: string;
  vaccine: string;
  dueDate: string;
  status: 'OVERDUE' | 'UPCOMING' | 'COMPLETED';
}

export const INITIAL_IMMUNIZATION_DUE_LIST: ImmunizationDueItem[] = [
  {
    id: 'IMM-01',
    childName: 'Aarav Shinde',
    motherName: 'Kavita Shinde',
    age: '6 weeks',
    vaccine: 'Pentavalent 1',
    dueDate: '2026-08-15',
    status: 'OVERDUE',
  },
  {
    id: 'IMM-02',
    childName: 'Anaya Jadhav',
    motherName: 'Sunita Jadhav',
    age: 'At Birth',
    vaccine: 'BCG',
    dueDate: '2026-09-10',
    status: 'UPCOMING',
  },
  {
    id: 'IMM-03',
    childName: 'Rohan Gaikwad',
    motherName: 'Pooja Jadhav',
    age: '9 months',
    vaccine: 'Measles-Rubella (MR) 1',
    dueDate: '2026-09-18',
    status: 'UPCOMING',
  },
];

export interface DailyFieldTask {
  id: string;
  task: string;
  completed: boolean;
  priority: 'HIGH' | 'NORMAL';
}

export const INITIAL_DAILY_TASKS: DailyFieldTask[] = [
  {
    id: 'T1',
    task: 'Visit Pooja Jadhav (ANC)',
    completed: true,
    priority: 'HIGH',
  },
  {
    id: 'T2',
    task: 'Distribute IFA tablets at Sub-Centre',
    completed: false,
    priority: 'NORMAL',
  },
  {
    id: 'T3',
    task: 'Survey 4 pending households in Gaikwad Pada',
    completed: false,
    priority: 'HIGH',
  },
  {
    id: 'T4',
    task: 'Follow up on Aarav Shinde Pentavalent vaccination',
    completed: true,
    priority: 'HIGH',
  },
];

export interface PmsmaVisit {
  visitNo: number;
  idealWeeks: string;
  descriptionEn: string;
}

export const PMSMA_SCHEDULE: PmsmaVisit[] = [
  {
    visitNo: 1,
    idealWeeks: 'Within 12 weeks',
    descriptionEn: 'First trimester baseline ANC, blood/urine profile, IFA start',
  },
  {
    visitNo: 2,
    idealWeeks: '14 - 26 weeks',
    descriptionEn: 'Second trimester anomaly ultrasound, fetal heart rate, TT-1',
  },
  {
    visitNo: 3,
    idealWeeks: '28 - 34 weeks',
    descriptionEn: 'Third trimester pre-eclampsia surveillance, TT-2, glucose challenge',
  },
  {
    visitNo: 4,
    idealWeeks: '36 weeks till delivery',
    descriptionEn: 'Pre-delivery birth planning, institutional delivery readiness, Hb check',
  },
];

export interface DangerSignInfo {
  id: string;
  labelEn: string;
  guidanceEn: string;
  severity: 'HIGH' | 'CRITICAL';
}

export const DANGER_SIGNS_CATALOG: DangerSignInfo[] = [
  {
    id: 'DS-01',
    labelEn: 'Severe persistent headache',
    guidanceEn: 'Indicates severe pre-eclampsia or neurological complication',
    severity: 'CRITICAL',
  },
  {
    id: 'DS-02',
    labelEn: 'Visual blurriness',
    guidanceEn: 'Impending eclampsia symptom requiring urgent stabilization',
    severity: 'CRITICAL',
  },
  {
    id: 'DS-03',
    labelEn: 'Epigastric pain',
    guidanceEn: 'Subcapsular hepatic swelling / HELLP syndrome indicator',
    severity: 'CRITICAL',
  },
  {
    id: 'DS-04',
    labelEn: 'Vaginal bleeding or fluid leakage',
    guidanceEn: 'Placental abruption or premature membrane rupture',
    severity: 'CRITICAL',
  },
  {
    id: 'DS-05',
    labelEn: 'Convulsions or fainting fits',
    guidanceEn: 'Eclamptic seizure, immediate parenteral MgSO4 required',
    severity: 'CRITICAL',
  },
  {
    id: 'DS-06',
    labelEn: 'Decreased fetal movement in 3rd trimester',
    guidanceEn: 'Potential fetal distress, urgent NST/sonography needed',
    severity: 'HIGH',
  },
  {
    id: 'DS-07',
    labelEn: 'High grade fever with rigors',
    guidanceEn: 'Intrauterine or systemic sepsis risk',
    severity: 'HIGH',
  },
];

export const EMERGENCY_SPEED_DIALERS = [
  { number: '108', label: '108 Ambulance (ALS/BLS)' },
  { number: '102', label: '102 Janani Shishu Transport' },
  { number: '104', label: '104 Health Helpline' },
  { number: '02168290111', label: 'Sub-Centre Medical Officer' },
];
