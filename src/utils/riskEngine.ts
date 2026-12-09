// Risk Engine & High-Risk Patient Tracking Utility — Rural Healthcare Access Platform
// Zero unicode emojis: pure Lucide icon identifiers and HealthWay clinical rules

export interface RiskCategoryConfig {
  id: string;
  label: string;
  color: string;
  bgColor: string;
  iconName: string;
  followUpIntervalDays: number;
  criticalVitals: string[];
}

export const RISK_CATEGORIES: Record<string, RiskCategoryConfig> = {
  PREGNANT: {
    id: 'PREGNANT',
    label: 'High-Risk Pregnancy (ANC)',
    color: '#BE185D',
    bgColor: '#FCE7F3',
    iconName: 'HeartPulse',
    followUpIntervalDays: 7,
    criticalVitals: ['BP', 'Hb', 'Fetal Movement', 'Pedal Edema']
  },
  NEWBORN: {
    id: 'NEWBORN',
    label: 'High-Risk Infant / LBW',
    color: '#2563EB',
    bgColor: '#EFF6FF',
    iconName: 'Baby',
    followUpIntervalDays: 7,
    criticalVitals: ['Weight', 'Temperature', 'Suckling Reflex', 'Immunization']
  },
  DIABETES: {
    id: 'DIABETES',
    label: 'Uncontrolled Diabetes',
    color: '#EA580C',
    bgColor: '#FFF7ED',
    iconName: 'Activity',
    followUpIntervalDays: 14,
    criticalVitals: ['Fasting Glucose', 'PP Glucose', 'Foot Inspection', 'BP']
  },
  HYPERTENSION: {
    id: 'HYPERTENSION',
    label: 'Severe Hypertension',
    color: '#DC2626',
    bgColor: '#FEF2F2',
    iconName: 'HeartPulse',
    followUpIntervalDays: 14,
    criticalVitals: ['Systolic BP', 'Diastolic BP', 'Chest Symptoms', 'Pulse']
  },
  TUBERCULOSIS: {
    id: 'TUBERCULOSIS',
    label: 'Tuberculosis (TB DOTS)',
    color: '#059669',
    bgColor: '#ECFDF5',
    iconName: 'ShieldAlert',
    followUpIntervalDays: 3,
    criticalVitals: ['Dose Compliance', 'Cough Severity', 'Weight', 'Sputum Status']
  },
  MENTAL_HEALTH: {
    id: 'MENTAL_HEALTH',
    label: 'Mental Health & Epilepsy',
    color: '#7C3AED',
    bgColor: '#EDE9FE',
    iconName: 'Activity',
    followUpIntervalDays: 14,
    criticalVitals: ['Seizure Frequency', 'Sleep Pattern', 'Medication Compliance']
  },
  MALNUTRITION: {
    id: 'MALNUTRITION',
    label: 'Pediatric SAM / MAM',
    color: '#D97706',
    bgColor: '#FEF3C7',
    iconName: 'AlertTriangle',
    followUpIntervalDays: 7,
    criticalVitals: ['MUAC (mm)', 'Weight-for-Height', 'Bilateral Edema', 'Appetite Test']
  }
};

export interface UrgencyLevelConfig {
  id: string;
  label: string;
  color: string;
  bgColor: string;
  priorityRank: number;
}

export const URGENCY_LEVELS: Record<string, UrgencyLevelConfig> = {
  OVERDUE: {
    id: 'OVERDUE',
    label: 'Overdue',
    color: '#DC2626',
    bgColor: '#FEE2E2',
    priorityRank: 1
  },
  DUE_TODAY: {
    id: 'DUE_TODAY',
    label: 'Due Today',
    color: '#EA580C',
    bgColor: '#FFF7ED',
    priorityRank: 2
  },
  DUE_SOON: {
    id: 'DUE_SOON',
    label: 'Due Soon (1-3 Days)',
    color: '#D97706',
    bgColor: '#FEF3C7',
    priorityRank: 3
  },
  DUE_WEEK: {
    id: 'DUE_WEEK',
    label: 'Due This Week',
    color: '#2563EB',
    bgColor: '#EFF6FF',
    priorityRank: 4
  },
  ON_TRACK: {
    id: 'ON_TRACK',
    label: 'On Track',
    color: '#16A34A',
    bgColor: '#D1FAE5',
    priorityRank: 5
  }
};

export const ESCALATION_RULES = [
  {
    day: 1,
    titleEn: 'Day 1 Overdue — ASHA Worker Push Alert',
    actionEn: 'Automated SMS and mobile notification dispatched to assigned ASHA worker to conduct immediate home visit.'
  },
  {
    day: 3,
    titleEn: 'Day 3 Overdue — PHC Medical Officer Escalation',
    actionEn: 'Alert escalates to PHC Medical Officer to mobilize Health Supervisor and initiate telephonic tracking.'
  },
  {
    day: 7,
    titleEn: 'Day 7 Overdue — Regional Health Administrator Critical Action',
    actionEn: 'Red-flag critical intervention: Mobile medical unit or 108 ambulance outreach team dispatched.'
  }
];

export const getFollowUpUrgency = (nextFollowUpDateStr: string): { level: UrgencyLevelConfig; daysOverdue: number } => {
  const targetDate = new Date(nextFollowUpDateStr);
  targetDate.setHours(0, 0, 0, 0);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const diffTime = targetDate.getTime() - today.getTime();
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return { level: URGENCY_LEVELS.OVERDUE, daysOverdue: Math.abs(diffDays) };
  } else if (diffDays === 0) {
    return { level: URGENCY_LEVELS.DUE_TODAY, daysOverdue: 0 };
  } else if (diffDays <= 3) {
    return { level: URGENCY_LEVELS.DUE_SOON, daysOverdue: 0 };
  } else if (diffDays <= 7) {
    return { level: URGENCY_LEVELS.DUE_WEEK, daysOverdue: 0 };
  } else {
    return { level: URGENCY_LEVELS.ON_TRACK, daysOverdue: 0 };
  }
};
