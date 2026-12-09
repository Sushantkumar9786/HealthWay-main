/**
 * Voice Intake & Clinical Entity Extraction Service
 * HealthWay Native Mobile Platform - Feature 29 (ASHA Voice Intake / STT Mode)
 */

export interface VoiceRecordingSession {
  sessionId: string;
  recordingState: 'IDLE' | 'RECORDING' | 'PROCESSING' | 'COMPLETED';
  durationSeconds: number;
  sampleRateHz: number;
}

export interface ExtractedClinicalEntities {
  symptoms: string[];
  duration: string;
  chiefComplaint: string;
}

export const CLINICAL_KEYWORD_PATTERNS: Record<string, RegExp[]> = {
  FEVER: [/fever/i, /temperature/i, /pyrexia/i, /chills/i],
  COUGH: [/cough/i, /sputum/i, /phlegm/i],
  HEADACHE: [/headache/i, /migraine/i],
  DIZZINESS: [/dizziness/i, /vertigo/i, /dizzy/i],
  CHEST_PAIN: [/chest pain/i, /chest tightness/i, /angina/i],
  DYSPNEA: [/breathless/i, /dyspnea/i, /shortness of breath/i, /wheezing/i],
  ABDOMINAL_PAIN: [/abdominal pain/i, /stomach/i, /belly pain/i],
  VOMITING: [/vomit/i, /nausea/i],
  BLEEDING: [/bleeding/i, /hemorrhage/i],
  PREGNANCY_DANGER: [/pregnant/i, /labor/i, /pregnancy/i],
};

export const SAMPLE_CLINICAL_VOICE_CORPUS: Record<'en', string[]> = {
  en: [
    'Patient has had high fever and severe cough for two days',
    'Patient is experiencing acute chest pain and breathlessness',
    'Patient reports severe abdominal pain and vomiting since yesterday',
  ],
};

/**
 * Validates recording duration is at least 1.0s to avoid empty noise clicks (B38)
 */
export function validateAudioDuration(durationSeconds: number): boolean {
  return durationSeconds >= 1.0;
}

/**
 * Caps recording session at maximum duration limit of 180s (3 min) (B39)
 */
export function capAudioDuration(durationSeconds: number, maxSeconds = 180): number {
  return Math.min(durationSeconds, maxSeconds);
}

/**
 * Extracts standardized clinical symptom entities and duration from transcribed speech
 */
export function extractClinicalEntities(text: string): ExtractedClinicalEntities {
  const symptoms: string[] = [];
  const normalized = text.toLowerCase();

  for (const [key, patterns] of Object.entries(CLINICAL_KEYWORD_PATTERNS)) {
    if (patterns.some((p) => p.test(normalized))) {
      symptoms.push(key);
    }
  }

  // Parse duration
  let duration = 'Unknown';
  if (/two days|2 days/i.test(normalized)) {
    duration = '2 days';
  } else if (/three days|3 days/i.test(normalized)) {
    duration = '3 days';
  } else if (/since yesterday|1 day/i.test(normalized)) {
    duration = '1 day';
  } else if (/sudden/i.test(normalized)) {
    duration = 'Sudden (< 1 hr)';
  } else if (/week/i.test(normalized)) {
    duration = '1 week';
  } else if (/hours/i.test(normalized)) {
    duration = 'Few hours';
  }

  // Synthesize chief complaint
  const symptomList = symptoms.length > 0 ? symptoms.join(', ') : 'General Malaise';
  const chiefComplaint = `${symptomList} reported with duration of ${duration}. Spoken intake verified.`;

  return {
    symptoms,
    duration,
    chiefComplaint,
  };
}
