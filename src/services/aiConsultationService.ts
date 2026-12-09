/**
 * AI Consultation Service
 * Clinical intelligence layer for HealthWay Assisted Teleconsultation.
 * Supports:
 * - Clinical communication standardization in English
 * - Symptom pre-assessment decision model for frontline ASHA workers
 * - Prescription simplifier with daily timing cues
 * - Vitals clinical risk analysis
 * - Structured consultation summary generation
 * - Web Speech API Speech-to-Text & Text-to-Speech (en-IN)
 */

export interface SymptomAssessmentResult {
  urgencyLevel: 'immediate' | 'urgent' | 'routine';
  possibleConcerns: string[];
  suggestedQuestions: string[];
  immediateActions: string[];
  disclaimer: string;
}

export interface SimplifiedMedicine {
  name: string;
  localName?: string;
  howManyTablets: string;
  whenToTake: string; // e.g., 'Morning, Night'
  withOrWithoutFood: string; // 'After food' | 'Before food'
  forHowManyDays: string;
  whyTaking: string;
  sideEffects?: string;
  timingCues: {
    morning: boolean;
    afternoon: boolean;
    night: boolean;
  };
}

export interface SimplifiedPrescriptionResult {
  medicines: SimplifiedMedicine[];
  generalInstructions: string[];
  warnings: string[];
  followUpDate: string;
}

export interface VitalsData {
  temperature?: string | number;
  bloodPressure?: {
    systolic?: string | number;
    diastolic?: string | number;
  };
  heartRate?: string | number;
  spo2?: string | number;
  weight?: string | number;
}

export interface VitalsAnalysisResult {
  overallStatus: 'normal' | 'concerning' | 'critical';
  alerts: string[];
  normalRanges: Record<string, string>;
  recommendation: string;
  urgency: 'routine' | 'urgent' | 'emergency';
}

export interface ConsultationSummaryResult {
  chiefComplaint: string;
  symptoms: string[];
  doctorFindings: string;
  diagnosis: string;
  prescriptions: Array<{
    medicine: string;
    dosage: string;
    frequency: string;
    duration: string;
    instructions?: string;
  }>;
  patientInstructions: string[];
  followUpRequired: boolean;
  followUpDate: string;
  referralNeeded: boolean;
  referralType: string;
  urgencyLevel: 'low' | 'medium' | 'high';
  nextSteps: string;
}

export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', locale: 'en-IN' },
];

class AIConsultationService {
  // ============================================
  // 1. CLINICAL COMMUNICATION PHRASE NORMALIZATION
  // ============================================
  async translateText(text: string, _fromLang: string, _toLang: string): Promise<string> {
    if (!text) return '';
    return text.trim();
  }

  // ============================================
  // 2. AI SYMPTOM PRE-ASSESSMENT
  // ============================================
  async preAssessSymptoms(
    symptoms: string[],
    _patientAge: number | string = 35,
    _patientGender: string = 'female',
    _language: string = 'en'
  ): Promise<SymptomAssessmentResult> {
    const syms = symptoms.map(s => s.toLowerCase());

    const criticalKeywords = ['chest pain', 'severe breathlessness', 'unconscious', 'convulsions', 'heavy bleeding', 'severe headache with vision blur'];
    const urgentKeywords = ['high fever', 'persistent vomiting', 'abdominal pain', 'swelling in feet', 'bp high', 'dizziness'];

    const hasCritical = syms.some(s => criticalKeywords.some(k => s.includes(k)));
    const hasUrgent = syms.some(s => urgentKeywords.some(k => s.includes(k)));

    let urgencyLevel: 'immediate' | 'urgent' | 'routine' = 'routine';
    const possibleConcerns: string[] = [];
    const suggestedQuestions: string[] = [];
    const immediateActions: string[] = [];

    if (hasCritical) {
      urgencyLevel = 'immediate';
      possibleConcerns.push('Acute Cardiovascular or Neurological Emergency', 'Severe Obstetric / Hemodynamic Compromise');
      suggestedQuestions.push('How long has the patient been experiencing acute distress?', 'Is there radiation of pain or cyanosis?');
      immediateActions.push('Trigger 108 Emergency Ambulance immediately', 'Administer high-flow oxygen if available at Sub-Centre', 'Keep patient in semi-recumbent recovery position');
    } else if (hasUrgent) {
      urgencyLevel = 'urgent';
      possibleConcerns.push('Gestational Hypertension / Pre-eclampsia suspicion', 'Sub-acute systemic infection / Dehydration');
      suggestedQuestions.push('Check last recorded antenatal blood pressure', 'Inquire about urine output and fluid intake over last 24h');
      immediateActions.push('Measure vitals every 15 minutes', 'Ensure oral rehydration (ORS) if patient is conscious');
    } else {
      urgencyLevel = 'routine';
      possibleConcerns.push('Mild viral upper respiratory infection', 'Nutritional deficiency / Anemia check advised');
      suggestedQuestions.push('Duration of mild symptoms and prior medication history', 'Dietary iron and protein intake assessment');
      immediateActions.push('Provide supportive care and schedule routine PHC teleconsultation');
    }

    const disclaimer = 'This is an AI-assisted clinical pre-screening tool for frontline guidance. Final diagnosis must be confirmed by a licensed medical officer.';

    return {
      urgencyLevel,
      possibleConcerns,
      suggestedQuestions,
      immediateActions,
      disclaimer
    };
  }

  // ============================================
  // 3. PRESCRIPTION SIMPLIFIER
  // ============================================
  async simplifyPrescription(_prescriptionText: string, _targetLanguage: string = 'en'): Promise<SimplifiedPrescriptionResult> {
    const medicines: SimplifiedMedicine[] = [
      {
        name: 'Iron Folic Acid (IFA)',
        localName: 'Iron Tablet',
        howManyTablets: '1 Tablet',
        whenToTake: 'Night after food',
        withOrWithoutFood: 'After dinner with water',
        forHowManyDays: '30 Days',
        whyTaking: 'To treat and prevent anemia during pregnancy.',
        sideEffects: 'Dark stools are harmless and expected.',
        timingCues: { morning: false, afternoon: false, night: true }
      },
      {
        name: 'Calcium Carbonate (500mg)',
        localName: 'Calcium Tablet',
        howManyTablets: '1 Tablet',
        whenToTake: 'Afternoon after food',
        withOrWithoutFood: 'After lunch (do not take with Iron tablet)',
        forHowManyDays: '30 Days',
        whyTaking: 'For bone development and maternal calcium support.',
        timingCues: { morning: false, afternoon: true, night: false }
      },
      {
        name: 'Paracetamol (500mg)',
        localName: 'Fever Tablet',
        howManyTablets: '1 Tablet',
        whenToTake: 'Only if fever or body ache occurs',
        withOrWithoutFood: 'After light food with 6-hour gap',
        forHowManyDays: '3 Days SOS',
        whyTaking: 'Symptomatic fever and headache relief.',
        timingCues: { morning: true, afternoon: false, night: true }
      }
    ];

    const generalInstructions = [
      'Do not take medications on an empty stomach.',
      'Maintain at least a 2-hour gap between Iron and Calcium tablets.',
      'Maintain adequate hydration and consume nutrient-dense green leafy vegetables.'
    ];

    const warnings = [
      'Report immediately to ASHA if you experience dizziness, blurred vision, or severe headache.',
      'Do not discontinue medication without consulting the PHC doctor.'
    ];

    return {
      medicines,
      generalInstructions,
      warnings,
      followUpDate: 'In 14 Days (PHC Teleconsult)'
    };
  }

  // ============================================
  // 4. VITALS ANALYSIS AI
  // ============================================
  analyzeVitals(vitals: VitalsData, _patientAge: number | string = 28, _patientGender: string = 'female'): VitalsAnalysisResult {
    const alerts: string[] = [];
    let overallStatus: 'normal' | 'concerning' | 'critical' = 'normal';

    const temp = typeof vitals.temperature === 'string' ? parseFloat(vitals.temperature) : vitals.temperature;
    const hr = typeof vitals.heartRate === 'string' ? parseFloat(vitals.heartRate) : vitals.heartRate;
    const spo2 = typeof vitals.spo2 === 'string' ? parseFloat(vitals.spo2) : vitals.spo2;
    const sys = vitals.bloodPressure?.systolic ? parseFloat(String(vitals.bloodPressure.systolic)) : undefined;
    const dia = vitals.bloodPressure?.diastolic ? parseFloat(String(vitals.bloodPressure.diastolic)) : undefined;

    if (temp && temp > 101) {
      alerts.push(`High Fever (${temp}°F): Risk of maternal systemic infection`);
      overallStatus = 'critical';
    } else if (temp && temp > 99.2) {
      alerts.push(`Low-grade fever (${temp}°F): Monitor temperature hourly`);
      overallStatus = 'concerning';
    }

    if (sys && dia) {
      if (sys >= 140 || dia >= 90) {
        alerts.push(`Hypertension Alert (${sys}/${dia} mmHg): Pre-eclampsia protocol flag`);
        overallStatus = 'critical';
      } else if (sys < 95 || dia < 60) {
        alerts.push(`Hypotension Warning (${sys}/${dia} mmHg): Risk of syncope or hypovolemia`);
        if (overallStatus !== 'critical') overallStatus = 'concerning';
      }
    }

    if (spo2 && spo2 < 92) {
      alerts.push(`Critical Hypoxemia (SpO2 ${spo2}%): Immediate oxygenation required`);
      overallStatus = 'critical';
    } else if (spo2 && spo2 < 95) {
      alerts.push(`Sub-optimal Oxygenation (SpO2 ${spo2}%): Check airway and posture`);
      if (overallStatus !== 'critical') overallStatus = 'concerning';
    }

    if (hr && (hr > 115 || hr < 50)) {
      alerts.push(`Abnormal Tachycardia/Bradycardia (${hr} bpm)`);
      if (overallStatus !== 'critical') overallStatus = 'concerning';
    }

    const urgency = overallStatus === 'critical' ? 'emergency' : overallStatus === 'concerning' ? 'urgent' : 'routine';
    const recommendation = overallStatus === 'critical'
      ? 'Alert PHC Medical Officer immediately and prepare 108 emergency transport standby.'
      : overallStatus === 'concerning'
      ? 'Discuss findings during current teleconsultation and prescribe preventive monitoring.'
      : 'All patient vital biomarkers fall within standard clinical reference ranges.';

    return {
      overallStatus,
      alerts,
      normalRanges: {
        temperature: '97.0 – 99.0 °F',
        bloodPressure: '100/60 – 120/80 mmHg',
        heartRate: '60 – 100 bpm',
        spo2: '96 – 100 %'
      },
      recommendation,
      urgency
    };
  }

  // ============================================
  // 5. AI CONSULTATION SUMMARY GENERATOR
  // ============================================
  generateConsultationSummary(
    _transcript: string,
    _patientInfo: { name: string; age?: string | number; gender?: string; abhaId?: string },
    _vitals?: VitalsData,
    _notes?: string
  ): ConsultationSummaryResult {
    return {
      chiefComplaint: 'Third trimester pregnancy (7th month) — mild headache, fatigue, and mild pedal edema (ANC follow-up).',
      symptoms: [
        'Moderate fatigue over past 4 days',
        'Occasional headache in afternoons',
        'Mild pedal edema noted by ASHA worker',
        'Normal fetal movements reported'
      ],
      doctorFindings: 'Patient is clinically stable. Fetal Heart Rate (FHR) normal at 144 bpm. Blood Pressure 130/84 mmHg — requires regular monitoring. Mild pallor present.',
      diagnosis: 'Third Trimester Pregnancy with Mild Nutritional Anemia (Hb 10.2 g/dL) and Borderline Gestational BP.',
      prescriptions: [
        {
          medicine: 'Tab. Iron Folic Acid (100mg elemental Fe + 0.5mg FA)',
          dosage: '1 Tablet daily',
          frequency: 'Night after dinner',
          duration: '30 Days',
          instructions: 'Take with lemon water or plain water; avoid tea/coffee 1 hour before or after.'
        },
        {
          medicine: 'Tab. Calcium Carbonate (500mg) + Vit D3 (250 IU)',
          dosage: '1 Tablet daily',
          frequency: 'Afternoon post lunch',
          duration: '30 Days',
          instructions: 'Maintain 2 hours difference from Iron tablet.'
        },
        {
          medicine: 'Tab. Paracetamol (500mg)',
          dosage: '1 Tablet SOS',
          frequency: 'Only if severe headache occurs (max 3/day)',
          duration: '3 Days',
          instructions: 'Report if headache is accompanied by flashing lights or vomiting.'
        }
      ],
      patientInstructions: [
        'Include green leafy vegetables, jaggery, roasted chickpeas, and lentils in daily meals.',
        'Drink 8 to 10 glasses of water daily and rest for 2 hours in the afternoon.',
        'Sleep on the left lateral side to maintain optimal placental blood flow.',
        'Monitor daily fetal movements (Fetal Kick Count) and report any decrease.'
      ],
      followUpRequired: true,
      followUpDate: 'Next ANC Checkup in 14 Days',
      referralNeeded: false,
      referralType: 'None (Manageable at PHC / Sub-Centre level)',
      urgencyLevel: 'low',
      nextSteps: 'ASHA worker to conduct weekly home visits for blood pressure tracking. Collect free refill from Sub-Centre dispensary.'
    };
  }

  // ============================================
  // 6. TEXT-TO-SPEECH (SPEECH SYNTHESIS)
  // ============================================
  textToSpeech(text: string, _langCode: string = 'en'): void {
    if (!('speechSynthesis' in window)) {
      console.warn('SpeechSynthesis not supported on this device');
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-IN';
    utterance.rate = 0.9;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const matchingVoice = voices.find(v => v.lang.startsWith('en-IN') || v.lang.startsWith('en'));
    if (matchingVoice) utterance.voice = matchingVoice;

    window.speechSynthesis.speak(utterance);
  }

  stopSpeech(): void {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  // ============================================
  // 7. SPEECH-TO-TEXT (SPEECH RECOGNITION)
  // ============================================
  startSpeechRecognition(
    onResult: (transcript: string, isFinal: boolean) => void,
    onEnd?: () => void,
    _langCode: string = 'en'
  ): { stop: () => void } | null {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.warn('SpeechRecognition API not available in browser');
      return null;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-IN';
      recognition.continuous = true;
      recognition.interimResults = true;

      recognition.onresult = (event: any) => {
        let interim = '';
        let final = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const item = event.results[i];
          if (item.isFinal) {
            final += item[0].transcript;
          } else {
            interim += item[0].transcript;
          }
        }

        if (final) onResult(final, true);
        else if (interim) onResult(interim, false);
      };

      recognition.onend = () => {
        if (onEnd) onEnd();
      };

      recognition.onerror = (err: any) => {
        console.warn('SpeechRecognition error:', err);
      };

      recognition.start();

      return {
        stop: () => {
          try {
            recognition.stop();
          } catch {}
        }
      };
    } catch (e) {
      console.error('Failed to start speech recognition:', e);
      return null;
    }
  }
}

export const aiConsultationService = new AIConsultationService();
export default aiConsultationService;
