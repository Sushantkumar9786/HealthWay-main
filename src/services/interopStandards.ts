/**
 * HealthWay Interoperability Standards, Profiles and Registry Definitions
 * Ayushman Bharat Digital Mission (ABDM v2.0) & HL7 FHIR R4 (4.0.1)
 * Strictly zero unicode emojis.
 */

export interface AbdmStandardsConfig {
  version: string;
  fhirVersion: string;
  terminologies: {
    SNOMED_CT: string;
    ICD_10: string;
    LOINC: string;
    RxNorm: string;
    ICD_11: string;
  };
  profiles: {
    ABHA_PROFILE: string;
    ENCOUNTER: string;
    OBSERVATION: string;
    CONDITION: string;
    MEDICATION_REQUEST: string;
    DIAGNOSTIC_REPORT: string;
    IMMUNIZATION: string;
    COMPOSITION: string;
  };
  endpoints: {
    SANDBOX: string;
    PRODUCTION: string;
    HIP: string;
    HIU: string;
  };
}

export const ABDM_STANDARDS: AbdmStandardsConfig = {
  version: 'ABDM v2.0',
  fhirVersion: 'R4 (4.0.1)',
  terminologies: {
    SNOMED_CT: 'http://snomed.info/sct',
    ICD_10: 'http://hl7.org/fhir/sid/icd-10',
    LOINC: 'http://loinc.org',
    RxNorm: 'http://www.nlm.nih.gov/research/umls/rxnorm',
    ICD_11: 'http://hl7.org/fhir/sid/icd-11'
  },
  profiles: {
    ABHA_PROFILE: 'https://nrces.in/ndhm/fhir/r4/StructureDefinition/Patient',
    ENCOUNTER: 'https://nrces.in/ndhm/fhir/r4/StructureDefinition/Encounter',
    OBSERVATION: 'https://nrces.in/ndhm/fhir/r4/StructureDefinition/Observation',
    CONDITION: 'https://nrces.in/ndhm/fhir/r4/StructureDefinition/Condition',
    MEDICATION_REQUEST: 'https://nrces.in/ndhm/fhir/r4/StructureDefinition/MedicationRequest',
    DIAGNOSTIC_REPORT: 'https://nrces.in/ndhm/fhir/r4/StructureDefinition/DiagnosticReport',
    IMMUNIZATION: 'https://nrces.in/ndhm/fhir/r4/StructureDefinition/Immunization',
    COMPOSITION: 'https://nrces.in/ndhm/fhir/r4/StructureDefinition/Composition'
  },
  endpoints: {
    SANDBOX: 'https://dev.abdm.gov.in/gateway',
    PRODUCTION: 'https://live.abdm.gov.in/gateway',
    HIP: 'https://healthid.ndhm.gov.in',
    HIU: 'https://healthid.ndhm.gov.in'
  }
};

export interface FhirDocTypeDefinition {
  code: string;
  display: string;
  system: string;
  label: string;
  iconName: 'Stethoscope' | 'Hospital' | 'Microscope' | 'Pill' | 'Syringe' | 'Sprout';
  descriptionEn: string;
}

export const FHIR_DOCUMENT_TYPES: Record<string, FhirDocTypeDefinition> = {
  OPConsultation: {
    code: '371530004',
    display: 'Clinical consultation report',
    system: 'http://snomed.info/sct',
    label: 'OPD Consultation',
    iconName: 'Stethoscope',
    descriptionEn: 'Summary for OPD visits, teleconsultations, and primary care encounters'
  },
  DischargeSummary: {
    code: '373942005',
    display: 'Discharge summary',
    system: 'http://snomed.info/sct',
    label: 'Discharge Summary',
    iconName: 'Hospital',
    descriptionEn: 'In-patient hospitalization summary, procedures, and discharge advice'
  },
  DiagnosticReport: {
    code: '4241000179101',
    display: 'Diagnostic report',
    system: 'http://snomed.info/sct',
    label: 'Lab/Diagnostic Report',
    iconName: 'Microscope',
    descriptionEn: 'Pathology, microbiology, biochemistry and imaging test results'
  },
  Prescription: {
    code: '440545006',
    display: 'Prescription record',
    system: 'http://snomed.info/sct',
    label: 'Prescription',
    iconName: 'Pill',
    descriptionEn: 'Digital prescription with drug names, dosage, duration, and instructions'
  },
  ImmunizationRecord: {
    code: '41000179103',
    display: 'Immunization record',
    system: 'http://snomed.info/sct',
    label: 'Vaccination Record',
    iconName: 'Syringe',
    descriptionEn: 'Universal Immunization Programme (UIP) and vaccination history'
  },
  WellnessRecord: {
    code: '371531000',
    display: 'Report of clinical encounter',
    system: 'http://snomed.info/sct',
    label: 'Wellness Record',
    iconName: 'Sprout',
    descriptionEn: 'Preventive health checkups, vitals monitoring, and lifestyle metrics'
  }
};

export interface ConsentPurposeDefinition {
  code: string;
  display: string;
  description: string;
}

export const CONSENT_PURPOSES: Record<string, ConsentPurposeDefinition> = {
  CARE_MANAGEMENT: {
    code: 'CAREMGT',
    display: 'Care Management',
    description: 'Access records for patient care and clinical treatment at this facility'
  },
  SELF: {
    code: 'PATRQT',
    display: 'Patient Request',
    description: 'Patient viewing or downloading own personal health records'
  },
  RESEARCH: {
    code: 'HRESCH',
    display: 'Healthcare Research',
    description: 'Anonymized aggregate health data for public health research'
  },
  BILLING: {
    code: 'COVERAGE',
    display: 'Insurance / Billing',
    description: 'Insurance claim verification and health coverage processing'
  }
};

export interface ExternalSystemDefinition {
  id: string;
  name: string;
  shortName: string;
  iconName: 'Building2' | 'BarChart2' | 'Baby' | 'Activity' | 'Syringe' | 'Heart' | 'Hospital';
  color: string;
  bgColor: string;
  description: string;
  baseUrl: string;
  dataTypes: string[];
  reportingFrequency: string;
  status: 'CONNECTED' | 'PENDING' | 'SYNCING';
  lastSync?: string;
  latencyMs?: number;
}

export const EXTERNAL_SYSTEMS: Record<string, ExternalSystemDefinition> = {
  NHM: {
    id: 'NHM',
    name: 'National Health Mission',
    shortName: 'NHM Portal',
    iconName: 'Building2',
    color: '#1E40AF',
    bgColor: '#DBEAFE',
    description: 'National health reporting and public health coordination',
    baseUrl: 'https://nhm.gov.in/api',
    dataTypes: ['HMIS Reports', 'RCH Data', 'MCTS', 'ASHA Performance'],
    reportingFrequency: 'Monthly',
    status: 'CONNECTED',
    lastSync: '12 minutes ago',
    latencyMs: 42
  },
  HMIS: {
    id: 'HMIS',
    name: 'Health Management Information System',
    shortName: 'HMIS',
    iconName: 'BarChart2',
    color: '#059669',
    bgColor: '#D1FAE5',
    description: 'Hospital and health facility operational indicator reporting',
    baseUrl: 'https://hmis.nhp.gov.in/api',
    dataTypes: ['OPD/IPD', 'Surgery', 'Beds', 'Staff Attendance'],
    reportingFrequency: 'Monthly',
    status: 'CONNECTED',
    lastSync: '8 minutes ago',
    latencyMs: 38
  },
  MCTS: {
    id: 'MCTS',
    name: 'Mother & Child Tracking System',
    shortName: 'MCTS/RCH',
    iconName: 'Baby',
    color: '#BE185D',
    bgColor: '#FCE7F3',
    description: 'Maternal and child health tracking with high-risk pregnancy surveillance',
    baseUrl: 'https://mcts.nic.in/api',
    dataTypes: ['ANC Visits', 'Institutional Delivery', 'PNC Care', 'Child Immunization'],
    reportingFrequency: 'Real-time',
    status: 'CONNECTED',
    lastSync: '4 minutes ago',
    latencyMs: 29
  },
  NIKSHAY: {
    id: 'NIKSHAY',
    name: 'Nikshay — TB Notification System',
    shortName: 'Nikshay',
    iconName: 'Activity',
    color: '#059669',
    bgColor: '#D1FAE5',
    description: 'National TB case notification, treatment adherence and DBT Poshan tracking',
    baseUrl: 'https://nikshay.in/api',
    dataTypes: ['TB Cases', 'DOTS Adherence', 'Treatment Outcome', 'Nikshay Poshan'],
    reportingFrequency: 'Real-time',
    status: 'CONNECTED',
    lastSync: 'Just now',
    latencyMs: 34
  },
  COWIN: {
    id: 'COWIN',
    name: 'Co-WIN Vaccination Platform',
    shortName: 'Co-WIN',
    iconName: 'Syringe',
    color: '#7C3AED',
    bgColor: '#EDE9FE',
    description: 'National vaccination management and digitally signed certificates',
    baseUrl: 'https://cdn-api.co-vin.in/api',
    dataTypes: ['Vaccination Records', 'Dose Verification', 'Certificates'],
    reportingFrequency: 'Real-time',
    status: 'CONNECTED',
    lastSync: '18 minutes ago',
    latencyMs: 51
  },
  NCD: {
    id: 'NCD',
    name: 'NCD Control Programme',
    shortName: 'NCD Portal',
    iconName: 'Heart',
    color: '#DC2626',
    bgColor: '#FEE2E2',
    description: 'Non-communicable disease screening (Hypertension, Diabetes, Oral Cancer)',
    baseUrl: 'https://ncdportal.mohfw.gov.in/api',
    dataTypes: ['Hypertension', 'Diabetes', 'Cancer Screening', 'Lifestyle Advice'],
    reportingFrequency: 'Monthly',
    status: 'PENDING',
    lastSync: 'Pending Sync',
    latencyMs: 65
  },
  ABDM: {
    id: 'ABDM',
    name: 'Ayushman Bharat Digital Mission',
    shortName: 'ABDM Gateway',
    iconName: 'Hospital',
    color: '#F59E0B',
    bgColor: '#FEF3C7',
    description: 'National federated digital health network (ABHA, HIP, HIU, Health Locker)',
    baseUrl: 'https://live.abdm.gov.in',
    dataTypes: ['ABHA ID', 'PHR Address', 'FHIR Bundles', 'Consent Artifacts'],
    reportingFrequency: 'Real-time',
    status: 'CONNECTED',
    lastSync: 'Active live',
    latencyMs: 25
  }
};
