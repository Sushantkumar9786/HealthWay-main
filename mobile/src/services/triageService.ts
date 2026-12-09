/**
 * Clinical Symptom Triage Engine
 * HealthWay Native Mobile Platform - Feature 25
 * Strictly compliant with Tier 1 Feature 25 & WHO ETAT protocols
 */

import { VitalsReading, evaluateVitalsAlert } from './vitalsService';

export type TriageLevel = 'RED' | 'ORANGE' | 'YELLOW' | 'GREEN';

export type SymptomPathwayKey =
  | 'CHEST_PAIN'
  | 'HIGH_FEVER'
  | 'DYSPNEA'
  | 'ANTENATAL_COMPLICATIONS';

export interface SymptomOption {
  key: string;
  nameEn: string;
  severityDefault: number;
  isRedFlag?: boolean;
}

export const SYMPTOM_PATHWAYS: Record<
  SymptomPathwayKey,
  {
    nameEn: string;
    icon: string;
    options: SymptomOption[];
  }
> = {
  CHEST_PAIN: {
    nameEn: 'Chest Pain / Cardiac',
    icon: 'heartPulse',
    options: [
      {
        key: 'CHEST_PAIN_SEVERE',
        nameEn: 'Severe crushing chest pain radiating to left arm/jaw',
        severityDefault: 5,
        isRedFlag: true,
      },
      {
        key: 'CHEST_HEAVY',
        nameEn: 'Chest heaviness with sweating and cold clammy skin',
        severityDefault: 4,
        isRedFlag: true,
      },
      {
        key: 'CHEST_DISCOMFORT',
        nameEn: 'Mild chest discomfort worsening with deep breath',
        severityDefault: 2,
      },
    ],
  },
  HIGH_FEVER: {
    nameEn: 'High Fever / Infection',
    icon: 'thermometer',
    options: [
      {
        key: 'FEVER_SEVERE',
        nameEn: 'High grade fever (>103°F) with rigors, chills, or altered sensorium',
        severityDefault: 4,
        isRedFlag: true,
      },
      {
        key: 'FEVER_MODERATE',
        nameEn: 'Fever lasting >3 days with severe headache and joint pain',
        severityDefault: 3,
      },
      {
        key: 'FEVER_MILD',
        nameEn: 'Mild low-grade fever with runny nose and mild fatigue',
        severityDefault: 2,
      },
    ],
  },
  DYSPNEA: {
    nameEn: 'Breathing Difficulty / Respiratory',
    icon: 'lungs',
    options: [
      {
        key: 'RESPIRATORY_ARREST',
        nameEn: 'Severe respiratory distress, stridor, cyanosis (blue lips)',
        severityDefault: 5,
        isRedFlag: true,
      },
      {
        key: 'DYSPNEA_MODERATE',
        nameEn: 'Shortness of breath on mild exertion or wheezing',
        severityDefault: 3,
      },
      {
        key: 'COUGH_PRODUCTIVE',
        nameEn: 'Persistent productive cough for 2+ weeks (TB screening)',
        severityDefault: 2,
      },
    ],
  },
  ANTENATAL_COMPLICATIONS: {
    nameEn: 'Antenatal & Maternal Complications',
    icon: 'patient',
    options: [
      {
        key: 'ANC_BLEEDING',
        nameEn: 'Vaginal bleeding or fluid leakage in pregnancy',
        severityDefault: 5,
        isRedFlag: true,
      },
      {
        key: 'ANC_SEIZURE',
        nameEn: 'Severe headache, blurred vision, or convulsions (Eclampsia)',
        severityDefault: 5,
        isRedFlag: true,
      },
      {
        key: 'ANC_REDUCED_MOVEMENT',
        nameEn: 'Decreased fetal movements in 3rd trimester',
        severityDefault: 3,
      },
    ],
  },
};

export const TRIAGE_GUIDANCE = {
  RED: {
    en: 'Call 108 emergency ambulance immediately or proceed to Emergency Room',
  },
  ORANGE: {
    en: 'Proceed to nearest PHC/Hospital OPD immediately & alert duty nurse',
  },
  YELLOW: {
    en: 'Register in OPD queue and await doctor consultation today',
  },
  GREEN: {
    en: 'Can be managed with primary home care advice or routine appointment',
  },
};

export const TRIAGE_TRILINGUAL_GUIDANCE = TRIAGE_GUIDANCE;

export interface TriageEvaluation {
  level: TriageLevel;
  actionEn: string;
  guidance: {
    en: string;
  };
  isVitalsOverride?: boolean;
}

/**
 * Clinical Triage Evaluation Algorithm
 * Evaluates symptom severity + vitals critical overrides
 */
export function evaluateTriageLevel(
  symptomKey: string,
  severityLevel: number,
  vitals?: VitalsReading
): TriageEvaluation {
  // Check critical vitals override first
  if (vitals) {
    const vitalsAlert = evaluateVitalsAlert(vitals);
    if (vitalsAlert.isCritical) {
      return {
        level: 'RED',
        actionEn: TRIAGE_GUIDANCE.RED.en,
        guidance: TRIAGE_GUIDANCE.RED,
        isVitalsOverride: true,
      };
    }
  }

  // Symptom severity grading
  if (
    severityLevel >= 4 ||
    symptomKey === 'CHEST_PAIN_SEVERE' ||
    symptomKey === 'RESPIRATORY_ARREST' ||
    symptomKey === 'ANC_BLEEDING' ||
    symptomKey === 'ANC_SEIZURE'
  ) {
    return {
      level: 'RED',
      actionEn: TRIAGE_GUIDANCE.RED.en,
      guidance: TRIAGE_GUIDANCE.RED,
    };
  }

  if (severityLevel === 3) {
    return {
      level: 'ORANGE',
      actionEn: TRIAGE_GUIDANCE.ORANGE.en,
      guidance: TRIAGE_GUIDANCE.ORANGE,
    };
  }

  if (severityLevel === 2) {
    return {
      level: 'YELLOW',
      actionEn: TRIAGE_GUIDANCE.YELLOW.en,
      guidance: TRIAGE_GUIDANCE.YELLOW,
    };
  }

  return {
    level: 'GREEN',
    actionEn: TRIAGE_GUIDANCE.GREEN.en,
    guidance: TRIAGE_GUIDANCE.GREEN,
  };
}
