/**
 * Centralized domain constants, thresholds, weights, and storage keys for HealthWay frontend services.
 */

/**
 * Triage scoring thresholds used to classify urgency into RED, ORANGE, YELLOW, and GREEN levels.
 */
export const TRIAGE_SCORE_THRESHOLDS = {
  RED: 15,
  ORANGE: 8,
  YELLOW: 4,
} as const;

/**
 * Age-based risk multipliers applied during clinical triage score computation.
 */
export const TRIAGE_AGE_MODIFIERS = {
  INFANT_AGE_LIMIT: 1,
  CHILD_AGE_LIMIT: 5,
  OLDER_ADULT_AGE: 50,
  SENIOR_AGE: 65,
  INFANT_MULTIPLIER: 2.0,
  CHILD_MULTIPLIER: 1.7,
  SENIOR_MULTIPLIER: 1.5,
  OLDER_ADULT_MULTIPLIER: 1.2,
  DEFAULT_MULTIPLIER: 1.0,
  DEFAULT_AGE_FALLBACK: 30,
} as const;

/**
 * Symptom-onset duration multipliers applied during triage calculation.
 */
export const TRIAGE_DURATION_MODIFIERS: Record<string, number> = {
  sudden: 1.5,
  hours: 1.3,
  day: 1.1,
  days: 1.0,
  week: 0.9,
  weeks: 0.8,
};

/**
 * Vital sign thresholds and score weights used by the digital clinical triage engine.
 */
export const TRIAGE_VITAL_THRESHOLDS = {
  SPO2_CRITICAL_BELOW: 90,
  SPO2_CRITICAL_SCORE: 10,
  SPO2_LOW_BELOW: 94,
  SPO2_LOW_SCORE: 6,
  HEART_RATE_HIGH_ABOVE: 150,
  HEART_RATE_LOW_BELOW: 40,
  HEART_RATE_ABNORMAL_SCORE: 8,
  TEMP_EXTREME_F: 104,
  TEMP_EXTREME_SCORE: 7,
  TEMP_ELEVATED_F: 102,
  TEMP_ELEVATED_SCORE: 4,
  BP_SYSTOLIC_HIGH_CRISIS: 180,
  BP_SYSTOLIC_LOW_CRISIS: 80,
  BP_CRISIS_SCORE: 8,
  BP_SYSTOLIC_ELEVATED: 140,
  BP_ELEVATED_SCORE: 4,
  HIGH_RISK_CONDITION_MULTIPLIER: 1.25,
  PREGNANCY_MULTIPLIER: 1.2,
  MATERNAL_TRIGGER_BONUS: 5,
} as const;

/**
 * Chronic condition identifiers that elevate baseline clinical triage risk.
 */
export const TRIAGE_HIGH_RISK_CONDITIONS = [
  'diabetes',
  'heart_disease',
  'copd',
  'cancer',
  'kidney_disease',
  'immunocompromised',
] as const;

/**
 * Symptom identifiers that trigger urgent maternal escalation during pregnancy.
 */
export const TRIAGE_MATERNAL_TRIGGER_SYMPTOMS = [
  'pregnancy_emergency',
  'severe_abdominal',
  'headache',
  'high_fever',
  'heavy_bleeding',
] as const;

/**
 * Storage and BroadcastChannel identifiers for the triage queue.
 */
export const TRIAGE_STORAGE_KEYS = {
  QUEUE: 'hw_triage_queue_v1',
  CHANNEL: 'hw_triage_sync_channel',
} as const;

/**
 * Composite facility performance weights (must sum to 1.0).
 */
export const FACILITY_SCORE_WEIGHTS = {
  consultations: 0.20,
  staffAttendance: 0.20,
  medicineStock: 0.20,
  referralCompletion: 0.15,
  followUpCompliance: 0.15,
  tbCompliance: 0.10,
} as const;

/**
 * Minimum composite score cutoffs for facility performance grades.
 */
export const PERFORMANCE_GRADE_THRESHOLDS = {
  A: 85,
  B: 70,
  C: 55,
  D: 40,
  F: 0,
} as const;

/**
 * Score penalty applied per out-of-stock medicine in facility scoring.
 */
export const MEDICINE_STOCKOUT_PENALTY_PER_ITEM = 10;

/**
 * Follow-up day thresholds used to classify high-risk patient urgency tiers.
 */
export const RISK_URGENCY_DAY_THRESHOLDS = {
  DUE_SOON_MAX_DAYS: 3,
  DUE_WEEK_MAX_DAYS: 7,
} as const;

/**
 * Overdue day thresholds used to determine clinical escalation levels.
 */
export const ESCALATION_OVERDUE_DAY_THRESHOLDS = {
  MO_ALERT_MIN_DAYS: 3,
  DHO_CRITICAL_MIN_DAYS: 7,
} as const;

/**
 * Local storage key for the high-risk patient registry.
 */
export const HIGH_RISK_STORAGE_KEY = 'healthway_highrisk_patients_v2';

/**
 * Stock status thresholds and buffer calculation constants for medicine inventory engines.
 */
export const STOCK_THRESHOLDS = {
  EXPIRING_SOON_DAYS: 30,
  CRITICAL_MIN_THRESHOLD_RATIO: 0.3,
  UTILS_CRITICAL_PERCENT: 25,
  UTILS_LOW_PERCENT: 75,
  DEFAULT_MIN_THRESHOLD: 100,
  EMERGENCY_INDENT_BUFFER_MULTIPLIER: 2,
  SUPPLY_BUFFER_TARGET_DAYS: 45,
} as const;

/**
 * Multipliers applied to baseline medicine buffer thresholds by facility tier.
 */
export const STOCK_FACILITY_TYPE_MULTIPLIERS: Record<string, number> = {
  'District Hospital': 3.5,
  'Rural Hospital': 2.0,
  'Sub-Centre': 0.4,
  PHC: 1.0,
};

/**
 * Local storage keys used by the medicine inventory and indent service.
 */
export const MEDICINE_STORAGE_KEYS = {
  STOCK: 'healthway_facility_medicines_v2',
  INDENT: 'healthway_stock_indents_v2',
  NOTIFICATION_SUBS: 'healthway_medicine_notify_subs_v2',
} as const;
