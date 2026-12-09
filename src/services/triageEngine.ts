/**
 * HealthWay - Digital Clinical Triage Engine
 * Rule-based Clinical Decision Support System (CDSS) for Rural Healthcare
 * Adheres to WHO Emergency Triage Assessment and Treatment (ETAT) and NHM Protocols.
 */

import {
  TRIAGE_AGE_MODIFIERS,
  TRIAGE_DURATION_MODIFIERS,
  TRIAGE_HIGH_RISK_CONDITIONS,
  TRIAGE_MATERNAL_TRIGGER_SYMPTOMS,
  TRIAGE_SCORE_THRESHOLDS,
  TRIAGE_STORAGE_KEYS,
  TRIAGE_VITAL_THRESHOLDS,
} from '../config/constants';

export type TriageLevelKey = 'RED' | 'ORANGE' | 'YELLOW' | 'GREEN';
export type SymptomCategoryKey = 'critical' | 'urgent' | 'semiUrgent' | 'nonUrgent';

export interface TriageLevelConfig {
  level: TriageLevelKey;
  labelEn: string;
  descriptionEn: string;
  waitTimeEn: string;
  color: string;
  bgColor: string;
  borderColor: string;
  actionEn: string;
}

export const TRIAGE_LEVELS: Record<TriageLevelKey, TriageLevelConfig> = {
  RED: {
    level: 'RED',
    labelEn: 'Emergency / Critical',
    descriptionEn: 'Immediate life-saving medical intervention required without delay',
    waitTimeEn: 'IMMEDIATE',
    color: '#DC2626',
    bgColor: '#FEF2F2',
    borderColor: '#FCA5A5',
    actionEn: 'Call 108 emergency ambulance immediately or proceed to Emergency Room',
  },
  ORANGE: {
    level: 'ORANGE',
    labelEn: 'Urgent Priority',
    descriptionEn: 'Needs urgent clinical evaluation within 30 minutes',
    waitTimeEn: '< 30 mins',
    color: '#EA580C',
    bgColor: '#FFF7ED',
    borderColor: '#FDBA74',
    actionEn: 'Proceed to nearest PHC/Hospital OPD immediately & alert duty nurse',
  },
  YELLOW: {
    level: 'YELLOW',
    labelEn: 'Semi-Urgent',
    descriptionEn: 'Patient is stable, can wait up to 2 hours for consultation',
    waitTimeEn: '< 2 hours',
    color: '#D97706',
    bgColor: '#FFFBEB',
    borderColor: '#FDE68A',
    actionEn: 'Register in OPD queue and await doctor consultation today',
  },
  GREEN: {
    level: 'GREEN',
    labelEn: 'Non-Urgent / Routine',
    descriptionEn: 'Can be managed with primary home care advice or routine appointment',
    waitTimeEn: 'Scheduled / Routine',
    color: '#16A34A',
    bgColor: '#F0FDF4',
    borderColor: '#86EFAC',
    actionEn: 'Follow home care guidance. Visit PHC if symptoms persist after 48 hours',
  },
};

export interface SymptomItem {
  id: string;
  labelEn: string;
  weight: number;
  category: SymptomCategoryKey;
  descriptionEn?: string;
}

export const SYMPTOM_DATABASE: Record<SymptomCategoryKey, SymptomItem[]> = {
  critical: [
    { id: 'chest_pain', labelEn: 'Severe Chest Pain / Heavy Pressure', weight: 10, category: 'critical' },
    { id: 'difficulty_breathing', labelEn: 'Severe Shortness of Breath / Gasping', weight: 10, category: 'critical' },
    { id: 'unconscious', labelEn: 'Loss of Consciousness / Unresponsive', weight: 10, category: 'critical' },
    { id: 'heavy_bleeding', labelEn: 'Uncontrolled Severe Bleeding', weight: 10, category: 'critical' },
    { id: 'stroke_symptoms', labelEn: 'Facial Drooping / Slurred Speech / Sudden Weakness', weight: 10, category: 'critical' },
    { id: 'seizure', labelEn: 'Active Seizures / Convulsions / Fits', weight: 10, category: 'critical' },
    { id: 'severe_allergic', labelEn: 'Severe Allergic Reaction / Throat Swelling', weight: 10, category: 'critical' },
  ],
  urgent: [
    { id: 'high_fever', labelEn: 'High Grade Fever (>103°F / 39.4°C) with Chills', weight: 7, category: 'urgent' },
    { id: 'vomiting_blood', labelEn: 'Vomiting Blood or Black Stool', weight: 8, category: 'urgent' },
    { id: 'severe_abdominal', labelEn: 'Severe Acute Abdominal Pain / Rigidity', weight: 7, category: 'urgent' },
    { id: 'confusion', labelEn: 'Sudden Confusion / Disorientation', weight: 8, category: 'urgent' },
    { id: 'fracture_suspected', labelEn: 'Suspected Bone Fracture / Severe Trauma', weight: 7, category: 'urgent' },
    { id: 'pregnancy_emergency', labelEn: 'Maternal Emergency (Fluid Leak, Vaginal Bleeding, Severe Cramps)', weight: 9, category: 'urgent' },
    { id: 'eye_injury', labelEn: 'Eye Injury / Chemical Burn / Sudden Vision Loss', weight: 7, category: 'urgent' },
    { id: 'diabetic_emergency', labelEn: 'Diabetic Emergency (Extreme Dizziness / Shaking)', weight: 8, category: 'urgent' },
    { id: 'pediatric_lethargy', labelEn: 'Infant / Child Unable to Feed, Excessively Drowsy', weight: 8, category: 'urgent' },
  ],
  semiUrgent: [
    { id: 'moderate_fever', labelEn: 'Moderate Fever (100°F - 103°F) for 2+ Days', weight: 4, category: 'semiUrgent' },
    { id: 'mild_breathing', labelEn: 'Mild Wheezing or Persistent Productive Cough', weight: 5, category: 'semiUrgent' },
    { id: 'ear_pain', labelEn: 'Severe Earache with Pus or Fluid Discharge', weight: 4, category: 'semiUrgent' },
    { id: 'urinary_pain', labelEn: 'Burning / Painful Urination with Low Back Pain', weight: 4, category: 'semiUrgent' },
    { id: 'persistent_vomiting', labelEn: 'Repeated Vomiting / Diarrhea (4+ times, Signs of Dehydration)', weight: 4, category: 'semiUrgent' },
    { id: 'spreading_rash', labelEn: 'Rapidly Spreading Skin Rash or Welts', weight: 5, category: 'semiUrgent' },
    { id: 'severe_dental', labelEn: 'Severe Dental Infection with Cheek Swelling', weight: 4, category: 'semiUrgent' },
    { id: 'joint_swelling', labelEn: 'Painful Joint Swelling / Inability to Walk', weight: 4, category: 'semiUrgent' },
  ],
  nonUrgent: [
    { id: 'mild_cold', labelEn: 'Common Cold / Runny Nose / Sneezing', weight: 1, category: 'nonUrgent' },
    { id: 'mild_cough', labelEn: 'Mild Dry Cough (< 3 days)', weight: 1, category: 'nonUrgent' },
    { id: 'minor_cut', labelEn: 'Minor Scrape / Superficial Scratch', weight: 1, category: 'nonUrgent' },
    { id: 'mild_headache', labelEn: 'Mild Tension Headache / Fatigue', weight: 2, category: 'nonUrgent' },
    { id: 'insomnia', labelEn: 'Sleep Difficulty / Mild Anxiety', weight: 1, category: 'nonUrgent' },
    { id: 'mild_rash', labelEn: 'Localized Dry Skin / Minor Itching', weight: 2, category: 'nonUrgent' },
    { id: 'backache', labelEn: 'Mild Postural Backache', weight: 1, category: 'nonUrgent' },
    { id: 'prescription_refill', labelEn: 'Routine Chronic Medicine Refill / Routine BP Check', weight: 1, category: 'nonUrgent' },
  ],
};

export const CHRONIC_CONDITIONS = [
  { id: 'diabetes', labelEn: 'Diabetes (Type 1 / 2)' },
  { id: 'hypertension', labelEn: 'High Blood Pressure' },
  { id: 'heart_disease', labelEn: 'Heart Disease / CAD' },
  { id: 'copd', labelEn: 'Asthma / COPD / Lung Disease' },
  { id: 'kidney_disease', labelEn: 'Kidney Disease' },
  { id: 'cancer', labelEn: 'Cancer (Under Treatment)' },
  { id: 'immunocompromised', labelEn: 'Immunocompromised State / Steroids' },
];

export interface VitalSigns {
  temperature?: number | string; // in °F
  heartRate?: number | string;   // bpm
  spo2?: number | string;        // %
  bloodPressure?: string;        // systolic/diastolic, e.g. "130/85"
}

export interface TriageFormData {
  patientName: string;
  age: number | string;
  gender: 'male' | 'female' | 'other' | string;
  isPregnant?: boolean;
  duration: 'sudden' | 'hours' | 'day' | 'days' | 'week' | 'weeks';
  symptoms: string[];
  vitalSigns?: VitalSigns;
  existingConditions?: string[];
  abhaId?: string;
  phone?: string;
  notes?: string;
}

export interface TriageResult {
  referenceId: string;
  timestamp: string;
  triageLevel: TriageLevelConfig;
  score: number;
  symptomDetails: SymptomItem[];
  vitalFlags: string[];
  recommendationsEn: string[];
  urgencyAdviceEn: string;
  patientSummary: {
    name: string;
    age: number;
    gender: string;
    isPregnant: boolean;
    abhaId?: string;
    phone?: string;
    duration: string;
  };
}

/**
 * Computes the clinical risk multiplier for a patient's age.
 *
 * @param age - Patient age in years.
 * @returns Age-based multiplier applied to the raw triage score.
 */
export const getAgeModifier = (age: number): number => {
  if (age < TRIAGE_AGE_MODIFIERS.INFANT_AGE_LIMIT) return TRIAGE_AGE_MODIFIERS.INFANT_MULTIPLIER;
  if (age < TRIAGE_AGE_MODIFIERS.CHILD_AGE_LIMIT) return TRIAGE_AGE_MODIFIERS.CHILD_MULTIPLIER;
  if (age >= TRIAGE_AGE_MODIFIERS.SENIOR_AGE) return TRIAGE_AGE_MODIFIERS.SENIOR_MULTIPLIER;
  if (age >= TRIAGE_AGE_MODIFIERS.OLDER_ADULT_AGE) return TRIAGE_AGE_MODIFIERS.OLDER_ADULT_MULTIPLIER;
  return TRIAGE_AGE_MODIFIERS.DEFAULT_MULTIPLIER;
};

/**
 * Returns the onset-duration risk multiplier for triage scoring.
 *
 * @param duration - Symptom onset duration key.
 * @returns Duration-based multiplier.
 */
export const getDurationModifier = (duration: string): number => {
  return TRIAGE_DURATION_MODIFIERS[duration] ?? TRIAGE_AGE_MODIFIERS.DEFAULT_MULTIPLIER;
};

/**
 * Evaluates patient symptoms, vital signs, demographics, and comorbidities
 * to produce a prioritized triage classification and care guidance.
 *
 * @param formData - Structured clinical intake data.
 * @returns Calculated triage result with priority level, flags, and recommendations.
 */
export const calculateTriage = (formData: TriageFormData): TriageResult => {
  const ageNum = Number(formData.age) || TRIAGE_AGE_MODIFIERS.DEFAULT_AGE_FALLBACK;
  const ageMod = getAgeModifier(ageNum);
  const durMod = getDurationModifier(formData.duration);

  let rawScore = 0;
  let hasCritical = false;
  let hasUrgent = false;
  const symptomDetails: SymptomItem[] = [];

  const allSymptoms: SymptomItem[] = [
    ...SYMPTOM_DATABASE.critical,
    ...SYMPTOM_DATABASE.urgent,
    ...SYMPTOM_DATABASE.semiUrgent,
    ...SYMPTOM_DATABASE.nonUrgent,
  ];

  formData.symptoms.forEach(symId => {
    const found = allSymptoms.find(s => s.id === symId);
    if (found) {
      rawScore += found.weight;
      if (found.category === 'critical') hasCritical = true;
      if (found.category === 'urgent') hasUrgent = true;
      symptomDetails.push(found);
    }
  });

  let vitalScore = 0;
  const vitalFlags: string[] = [];

  if (formData.vitalSigns) {
    const spo2 = Number(formData.vitalSigns.spo2);
    if (spo2 && spo2 < TRIAGE_VITAL_THRESHOLDS.SPO2_CRITICAL_BELOW) {
      vitalScore += TRIAGE_VITAL_THRESHOLDS.SPO2_CRITICAL_SCORE;
      hasCritical = true;
      vitalFlags.push(`Critical SpO2: ${spo2}% (<${TRIAGE_VITAL_THRESHOLDS.SPO2_CRITICAL_BELOW}%)`);
    } else if (spo2 && spo2 < TRIAGE_VITAL_THRESHOLDS.SPO2_LOW_BELOW) {
      vitalScore += TRIAGE_VITAL_THRESHOLDS.SPO2_LOW_SCORE;
      hasUrgent = true;
      vitalFlags.push(`Low SpO2: ${spo2}% (<${TRIAGE_VITAL_THRESHOLDS.SPO2_LOW_BELOW}%)`);
    }

    const hr = Number(formData.vitalSigns.heartRate);
    if (
      hr &&
      (hr > TRIAGE_VITAL_THRESHOLDS.HEART_RATE_HIGH_ABOVE ||
        hr < TRIAGE_VITAL_THRESHOLDS.HEART_RATE_LOW_BELOW)
    ) {
      vitalScore += TRIAGE_VITAL_THRESHOLDS.HEART_RATE_ABNORMAL_SCORE;
      hasUrgent = true;
      vitalFlags.push(`Abnormal Pulse: ${hr} bpm`);
    }

    const temp = Number(formData.vitalSigns.temperature);
    if (temp && temp >= TRIAGE_VITAL_THRESHOLDS.TEMP_EXTREME_F) {
      vitalScore += TRIAGE_VITAL_THRESHOLDS.TEMP_EXTREME_SCORE;
      hasUrgent = true;
      vitalFlags.push(`Extreme High Temp: ${temp}°F`);
    } else if (temp && temp >= TRIAGE_VITAL_THRESHOLDS.TEMP_ELEVATED_F) {
      vitalScore += TRIAGE_VITAL_THRESHOLDS.TEMP_ELEVATED_SCORE;
      vitalFlags.push(`Elevated Temp: ${temp}°F`);
    }

    if (formData.vitalSigns.bloodPressure) {
      const parts = formData.vitalSigns.bloodPressure.split('/').map(p => Number(p.trim()));
      const sys = parts[0];
      const dia = parts[1];
      if (
        sys &&
        (sys >= TRIAGE_VITAL_THRESHOLDS.BP_SYSTOLIC_HIGH_CRISIS ||
          sys <= TRIAGE_VITAL_THRESHOLDS.BP_SYSTOLIC_LOW_CRISIS)
      ) {
        vitalScore += TRIAGE_VITAL_THRESHOLDS.BP_CRISIS_SCORE;
        hasUrgent = true;
        vitalFlags.push(`Hypertensive Crisis / Severe Hypotension: ${sys}/${dia || ''} mmHg`);
      } else if (sys && sys >= TRIAGE_VITAL_THRESHOLDS.BP_SYSTOLIC_ELEVATED) {
        vitalScore += TRIAGE_VITAL_THRESHOLDS.BP_ELEVATED_SCORE;
        vitalFlags.push(`Elevated BP: ${sys}/${dia || ''} mmHg`);
      }
    }
  }

  let totalScore = (rawScore + vitalScore) * ageMod * durMod;

  const hasHighRisk = formData.existingConditions?.some(c =>
    (TRIAGE_HIGH_RISK_CONDITIONS as readonly string[]).includes(c)
  );
  if (hasHighRisk) {
    totalScore *= TRIAGE_VITAL_THRESHOLDS.HIGH_RISK_CONDITION_MULTIPLIER;
  }

  if (formData.isPregnant) {
    totalScore *= TRIAGE_VITAL_THRESHOLDS.PREGNANCY_MULTIPLIER;
    const hasMaternalRisk = formData.symptoms.some(s =>
      (TRIAGE_MATERNAL_TRIGGER_SYMPTOMS as readonly string[]).includes(s)
    );
    if (hasMaternalRisk) {
      hasUrgent = true;
      totalScore += TRIAGE_VITAL_THRESHOLDS.MATERNAL_TRIGGER_BONUS;
    }
  }

  let levelKey: TriageLevelKey;
  if (hasCritical || totalScore >= TRIAGE_SCORE_THRESHOLDS.RED) {
    levelKey = 'RED';
  } else if (hasUrgent || totalScore >= TRIAGE_SCORE_THRESHOLDS.ORANGE) {
    levelKey = 'ORANGE';
  } else if (totalScore >= TRIAGE_SCORE_THRESHOLDS.YELLOW) {
    levelKey = 'YELLOW';
  } else {
    levelKey = 'GREEN';
  }

  const triageLevel = TRIAGE_LEVELS[levelKey];
  const recommendationsEn: string[] = [];

  if (levelKey === 'RED') {
    recommendationsEn.push(
      'Dial 108 immediately for emergency ambulance transport',
      'Keep patient resting flat with airway open; do NOT offer solid food or oral liquids',
      'If patient is unconscious, turn them gently into the lateral recovery position',
      'Alert nearest Rural Hospital or Sub-District Hospital Emergency Casualty before arrival',
      'Carry existing prescriptions and medical records with the emergency team'
    );
  } else if (levelKey === 'ORANGE') {
    recommendationsEn.push(
      'Proceed to Primary Health Centre (PHC) or Community Health Centre (CHC) within 30 minutes',
      'Notify the triage / duty nurse immediately upon arrival for prioritized vitals check',
      'Avoid strenuous movement; keep warm and hydrated with small sips of water if tolerated',
      'Do not delay seeking care as symptoms may progress rapidly',
      'Prepare ABHA ID or Aadhaar card for expedited OPD registration'
    );
  } else if (levelKey === 'YELLOW') {
    recommendationsEn.push(
      'Visit the nearest PHC or Sub-Centre OPD for clinical checkup today',
      'Register token in the OPD queue management system',
      'Drink plenty of clean boiled water or ORS to prevent dehydration',
      'Note down symptom timeline and exact medications taken',
      'Seek emergency escalation immediately if high fever, breathing distress, or vomiting blood develops'
    );
  } else {
    recommendationsEn.push(
      'Safe for home care management with adequate rest and hydration',
      'Take over-the-counter paracetamol / ORS as advised by ASHA worker or pharmacist',
      'Monitor body temperature and symptoms every 8 hours',
      'Book a routine PHC teleconsultation if condition does not improve within 48 hours',
      'Maintain good hygiene, clean hands, and balanced nutritious food'
    );
  }

  const roundedScore = Math.round(totalScore);
  const refId = `TRG-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

  return {
    referenceId: refId,
    timestamp: new Date().toISOString(),
    triageLevel,
    score: roundedScore,
    symptomDetails,
    vitalFlags,
    recommendationsEn,
    urgencyAdviceEn: triageLevel.actionEn,
    patientSummary: {
      name: formData.patientName || 'Patient',
      age: ageNum,
      gender: formData.gender || 'Not specified',
      isPregnant: !!formData.isPregnant,
      abhaId: formData.abhaId,
      phone: formData.phone,
      duration: formData.duration,
    },
  };
};

export interface TriageQueueEntry {
  id: string;
  referenceId: string;
  patientName: string;
  age: number;
  gender: string;
  isPregnant: boolean;
  triageLevel: TriageLevelKey;
  score: number;
  symptomsCount: number;
  topSymptomEn: string;
  waitTime: string;
  timestamp: string;
  status: 'waiting' | 'in-progress' | 'discharged' | 'referred';
  vitalsSummary?: string;
  assignedFacility?: string;
}

const TRIAGE_QUEUE_KEY = TRIAGE_STORAGE_KEYS.QUEUE;
const TRIAGE_CHANNEL_NAME = TRIAGE_STORAGE_KEYS.CHANNEL;

/**
 * Retrieves the persisted triage queue from localStorage, seeding sample cases if empty.
 *
 * @returns Ordered list of triage queue entries.
 */
export const getTriageQueue = (): TriageQueueEntry[] => {
  try {
    const raw = localStorage.getItem(TRIAGE_QUEUE_KEY);
    if (!raw) {
      const initial: TriageQueueEntry[] = [
        {
          id: 'TQ-901',
          referenceId: 'TRG-2024-819201',
          patientName: 'Sunita Ramesh Patil',
          age: 24,
          gender: 'female',
          isPregnant: true,
          triageLevel: 'ORANGE',
          score: 14,
          symptomsCount: 3,
          topSymptomEn: 'Maternal Emergency & High Fever',
          waitTime: '< 30 mins',
          timestamp: new Date(Date.now() - 12 * 60000).toISOString(),
          status: 'waiting',
          vitalsSummary: 'BP: 140/92, SpO2: 96%, Temp: 101.4°F',
          assignedFacility: 'PHC Shirur Emergency Bay',
        },
        {
          id: 'TQ-902',
          referenceId: 'TRG-2024-742189',
          patientName: 'Kisan Baburao More',
          age: 68,
          gender: 'male',
          isPregnant: false,
          triageLevel: 'RED',
          score: 22,
          symptomsCount: 4,
          topSymptomEn: 'Severe Chest Pain & Low SpO2',
          waitTime: 'IMMEDIATE',
          timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
          status: 'in-progress',
          vitalsSummary: 'BP: 185/110, SpO2: 88%, HR: 118',
          assignedFacility: 'PHC Shirur Emergency Bay',
        },
        {
          id: 'TQ-903',
          referenceId: 'TRG-2024-601944',
          patientName: 'Aarav Sachin Shinde',
          age: 3,
          gender: 'male',
          isPregnant: false,
          triageLevel: 'YELLOW',
          score: 6,
          symptomsCount: 2,
          topSymptomEn: 'Moderate Fever & Vomiting',
          waitTime: '< 2 hours',
          timestamp: new Date(Date.now() - 35 * 60000).toISOString(),
          status: 'waiting',
          vitalsSummary: 'Temp: 101.8°F, SpO2: 98%',
          assignedFacility: 'PHC Shirur Pediatric OPD',
        },
      ];
      localStorage.setItem(TRIAGE_QUEUE_KEY, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(raw);
  } catch {
    return [];
  }
};

/**
 * Persists a newly calculated triage result into the prioritized triage queue
 * and broadcasts the update across open tabs.
 *
 * @param result - Computed triage result.
 * @param assignedFacility - Target facility name.
 * @returns Newly created triage queue entry.
 */
export const saveTriageEntry = (result: TriageResult, assignedFacility = 'PHC Shirur'): TriageQueueEntry => {
  const queue = getTriageQueue();
  const topSymptom = result.symptomDetails[0];

  const entry: TriageQueueEntry = {
    id: `TQ-${Math.floor(100 + Math.random() * 900)}`,
    referenceId: result.referenceId,
    patientName: result.patientSummary.name,
    age: result.patientSummary.age,
    gender: result.patientSummary.gender,
    isPregnant: result.patientSummary.isPregnant,
    triageLevel: result.triageLevel.level,
    score: result.score,
    symptomsCount: result.symptomDetails.length,
    topSymptomEn: topSymptom ? topSymptom.labelEn : 'General Malaise',
    waitTime: result.triageLevel.waitTimeEn,
    timestamp: result.timestamp,
    status: 'waiting',
    vitalsSummary: result.vitalFlags.join(', ') || 'Vitals Normal / Unrecorded',
    assignedFacility,
  };

  if (entry.triageLevel === 'RED') {
    queue.unshift(entry);
  } else if (entry.triageLevel === 'ORANGE') {
    const firstNonRedIndex = queue.findIndex(q => q.triageLevel !== 'RED');
    if (firstNonRedIndex === -1) queue.push(entry);
    else queue.splice(firstNonRedIndex, 0, entry);
  } else {
    queue.push(entry);
  }

  try {
    localStorage.setItem(TRIAGE_QUEUE_KEY, JSON.stringify(queue));
    if (typeof BroadcastChannel !== 'undefined') {
      const channel = new BroadcastChannel(TRIAGE_CHANNEL_NAME);
      channel.postMessage({ type: 'NEW_TRIAGE', entry });
      channel.close();
    }
  } catch (err) {
    console.warn('[TriageEngine] Failed to persist or broadcast new triage entry:', err);
  }

  return entry;
};

/**
 * Updates the workflow status of an existing triage queue entry and notifies listeners.
 *
 * @param id - Triage queue entry identifier.
 * @param status - Updated queue workflow status.
 */
export const updateTriageEntryStatus = (id: string, status: TriageQueueEntry['status']): void => {
  const queue = getTriageQueue();
  const idx = queue.findIndex(q => q.id === id);
  if (idx !== -1) {
    queue[idx].status = status;
    try {
      localStorage.setItem(TRIAGE_QUEUE_KEY, JSON.stringify(queue));
      if (typeof BroadcastChannel !== 'undefined') {
        const channel = new BroadcastChannel(TRIAGE_CHANNEL_NAME);
        channel.postMessage({ type: 'STATUS_UPDATE', id, status });
        channel.close();
      }
    } catch (err) {
      console.warn('[TriageEngine] Failed to update or broadcast triage status:', err);
    }
  }
};
