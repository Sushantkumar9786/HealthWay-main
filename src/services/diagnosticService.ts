export type DiagnosticCategory =
  | 'Hematology'
  | 'Biochemistry'
  | 'Urine'
  | 'Microbiology'
  | 'Radiology';

export type TestPriority = 'STAT' | 'URGENT' | 'ROUTINE';

export type SampleCollectionMethod = 'VISIT_LAB' | 'HOME_COLLECTION' | 'AT_FACILITY';

export type TestOrderStatus =
  | 'ORDERED'
  | 'SAMPLE_COLLECTED'
  | 'IN_TRANSIT'
  | 'PROCESSING'
  | 'COMPLETED'
  | 'CANCELLED';

export interface ParameterResult {
  parameterId: string;
  name: string;
  value: string;
  unit: string;
  referenceRange: string;
  flag: 'NORMAL' | 'BORDERLINE' | 'CRITICAL';
  criticalReasonEn?: string;
}

export interface CatalogTestItem {
  id: string;
  code: string;
  nameEn: string;
  category: DiagnosticCategory;
  categoryLabelEn: string;
  sampleType: string;
  fastingRequired: boolean;
  tatHours: number;
  isEmpanelledGovt: boolean;
  defaultParameters?: ParameterResult[];
}

export interface DiagnosticLabFacility {
  id: string;
  nameEn: string;
  typeEn: string;
  distanceKm: number;
  operatingHours: string;
  isOpenNow: boolean;
  isEmpanelled: boolean;
  isGovtOnly: boolean;
  hasHomeCollection: boolean;
  accreditation: string;
  testsAvailableCount: number;
  turnaroundTimeLabel: string;
  phone: string;
  address: string;
}

export interface TestOrderItem {
  id: string; // Token format: ORD-YYYYMMDD-RANDOM
  patientId: string;
  patientNameEn: string;
  patientPhone: string;
  patientAge: number;
  patientGender: string;
  abhaId: string;

  prescribedByDoctorEn: string;
  facilityEn: string;

  targetLabId: string;
  targetLabNameEn: string;

  tests: CatalogTestItem[];
  priority: TestPriority;
  collectionMethod: SampleCollectionMethod;
  clinicalNotes: string;

  status: TestOrderStatus;
  createdAt: string;
  updatedAt: string;
  barcode: string;

  sampleCollectedAt?: string;
  inTransitAt?: string;
  processingAt?: string;
  completedAt?: string;

  // Lab Results
  results?: ParameterResult[];
  overallImpressionEn?: string;
  hasCriticalValue: boolean;
  verifiedByPathologistEn?: string;
  nablCertNumber?: string;
  abhaRecordSyncId?: string;
  pdfDownloadUrl?: string;
}

export const CATALOG_TESTS: CatalogTestItem[] = [
  // 1. Hematology (Blood) - 12 tests
  {
    id: 'TEST-HEM-01',
    code: 'CBC',
    nameEn: 'Complete Blood Count with Platelets & ESR',
    category: 'Hematology',
    categoryLabelEn: 'Hematology',
    sampleType: 'Whole Blood (EDTA)',
    fastingRequired: false,
    tatHours: 4,
    isEmpanelledGovt: true,
    defaultParameters: [
      { parameterId: 'p1', name: 'Hemoglobin (Hb)', value: '10.2', unit: 'g/dL', referenceRange: '12.0 - 15.5', flag: 'BORDERLINE', criticalReasonEn: 'Mild Anemia' },
      { parameterId: 'p2', name: 'Total Leucocyte Count (WBC)', value: '7,800', unit: '/cu.mm', referenceRange: '4,000 - 11,000', flag: 'NORMAL' },
      { parameterId: 'p3', name: 'Platelet Count', value: '2.1', unit: 'Lakh/cu.mm', referenceRange: '1.5 - 4.5', flag: 'NORMAL' },
      { parameterId: 'p4', name: 'RBC Count', value: '4.1', unit: 'mil/cu.mm', referenceRange: '3.8 - 5.2', flag: 'NORMAL' },
      { parameterId: 'p5', name: 'ESR (Westergren)', value: '18', unit: 'mm/1st hr', referenceRange: '0 - 20', flag: 'NORMAL' },
    ],
  },
  {
    id: 'TEST-HEM-02',
    code: 'HB-STAT',
    nameEn: 'Hemoglobin Quick PoCT (Point-of-Care)',
    category: 'Hematology',
    categoryLabelEn: 'Hematology',
    sampleType: 'Capillary Blood',
    fastingRequired: false,
    tatHours: 1,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-HEM-03',
    code: 'BG-RH',
    nameEn: 'Blood Grouping & Rh Typing',
    category: 'Hematology',
    categoryLabelEn: 'Hematology',
    sampleType: 'Whole Blood',
    fastingRequired: false,
    tatHours: 2,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-HEM-04',
    code: 'PBS-MP',
    nameEn: 'Peripheral Blood Smear for Malaria Parasite',
    category: 'Hematology',
    categoryLabelEn: 'Hematology',
    sampleType: 'Whole Blood Smear',
    fastingRequired: false,
    tatHours: 3,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-HEM-05',
    code: 'HBA1C',
    nameEn: 'Glycated Hemoglobin (HbA1c Glycemic Index)',
    category: 'Hematology',
    categoryLabelEn: 'Hematology',
    sampleType: 'Whole Blood (EDTA)',
    fastingRequired: false,
    tatHours: 6,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-HEM-06',
    code: 'SICKLE',
    nameEn: 'Sickle Cell Solubility & HPLC Screening',
    category: 'Hematology',
    categoryLabelEn: 'Hematology',
    sampleType: 'Whole Blood',
    fastingRequired: false,
    tatHours: 12,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-HEM-07',
    code: 'DENGUE-NS1',
    nameEn: 'Dengue NS1 Antigen & Duo Antibody Test',
    category: 'Hematology',
    categoryLabelEn: 'Hematology',
    sampleType: 'Serum',
    fastingRequired: false,
    tatHours: 2,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-HEM-08',
    code: 'PT-INR',
    nameEn: 'Prothrombin Time with INR (Coagulation)',
    category: 'Hematology',
    categoryLabelEn: 'Hematology',
    sampleType: 'Citrated Plasma',
    fastingRequired: false,
    tatHours: 3,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-HEM-09',
    code: 'RETIC',
    nameEn: 'Reticulocyte Count (Bone Marrow Activity)',
    category: 'Hematology',
    categoryLabelEn: 'Hematology',
    sampleType: 'Whole Blood',
    fastingRequired: false,
    tatHours: 4,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-HEM-10',
    code: 'BT-CT',
    nameEn: 'Bleeding Time (BT) & Clotting Time (CT)',
    category: 'Hematology',
    categoryLabelEn: 'Hematology',
    sampleType: 'Capillary Blood',
    fastingRequired: false,
    tatHours: 1,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-HEM-11',
    code: 'COOMBS',
    nameEn: 'Coombs Test (Rh Incompatibility Screening)',
    category: 'Hematology',
    categoryLabelEn: 'Hematology',
    sampleType: 'EDTA Blood',
    fastingRequired: false,
    tatHours: 6,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-HEM-12',
    code: 'SERUM-FE',
    nameEn: 'Serum Ferritin, Iron & TIBC Profile',
    category: 'Hematology',
    categoryLabelEn: 'Hematology',
    sampleType: 'Serum',
    fastingRequired: true,
    tatHours: 12,
    isEmpanelledGovt: true,
  },

  // 2. Biochemistry - 12 tests
  {
    id: 'TEST-BIO-01',
    code: 'FBS-PPBS',
    nameEn: 'Fasting & Post-Prandial Blood Sugar',
    category: 'Biochemistry',
    categoryLabelEn: 'Biochemistry',
    sampleType: 'Fluoride Plasma',
    fastingRequired: true,
    tatHours: 2,
    isEmpanelledGovt: true,
    defaultParameters: [
      { parameterId: 'bp1', name: 'Fasting Blood Sugar (FBS)', value: '98', unit: 'mg/dL', referenceRange: '70 - 100', flag: 'NORMAL' },
      { parameterId: 'bp2', name: 'Post-Prandial Blood Sugar (PPBS)', value: '136', unit: 'mg/dL', referenceRange: '< 140', flag: 'NORMAL' },
    ],
  },
  {
    id: 'TEST-BIO-02',
    code: 'RBS-STAT',
    nameEn: 'Random Blood Sugar (PoCT Glucometer)',
    category: 'Biochemistry',
    categoryLabelEn: 'Biochemistry',
    sampleType: 'Capillary Whole Blood',
    fastingRequired: false,
    tatHours: 1,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-BIO-03',
    code: 'LFT',
    nameEn: 'Liver Function Test (Bilirubin, SGOT, SGPT, ALP, Proteins)',
    category: 'Biochemistry',
    categoryLabelEn: 'Biochemistry',
    sampleType: 'Serum',
    fastingRequired: true,
    tatHours: 6,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-BIO-04',
    code: 'KFT-RFT',
    nameEn: 'Kidney Function Test (Creatinine, Urea, BUN, Uric Acid)',
    category: 'Biochemistry',
    categoryLabelEn: 'Biochemistry',
    sampleType: 'Serum',
    fastingRequired: false,
    tatHours: 4,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-BIO-05',
    code: 'LIPID',
    nameEn: 'Lipid Profile (Cardiovascular Risk Evaluation)',
    category: 'Biochemistry',
    categoryLabelEn: 'Biochemistry',
    sampleType: 'Serum',
    fastingRequired: true,
    tatHours: 6,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-BIO-06',
    code: 'THYROID-TSH',
    nameEn: 'Thyroid Function Profile (TSH, FT3, FT4)',
    category: 'Biochemistry',
    categoryLabelEn: 'Biochemistry',
    sampleType: 'Serum',
    fastingRequired: false,
    tatHours: 8,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-BIO-07',
    code: 'SERUM-ELECTRO',
    nameEn: 'Serum Electrolytes (Na+, K+, Cl-)',
    category: 'Biochemistry',
    categoryLabelEn: 'Biochemistry',
    sampleType: 'Serum',
    fastingRequired: false,
    tatHours: 2,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-BIO-08',
    code: 'SERUM-CALCIUM',
    nameEn: 'Serum Total Calcium & Phosphorus',
    category: 'Biochemistry',
    categoryLabelEn: 'Biochemistry',
    sampleType: 'Serum',
    fastingRequired: false,
    tatHours: 4,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-BIO-09',
    code: 'TROP-I-STAT',
    nameEn: 'High-Sensitivity Cardiac Troponin I (MI Rule-out)',
    category: 'Biochemistry',
    categoryLabelEn: 'Biochemistry',
    sampleType: 'Serum / Whole Blood',
    fastingRequired: false,
    tatHours: 1,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-BIO-10',
    code: 'SERUM-AMYLASE',
    nameEn: 'Serum Amylase & Lipase',
    category: 'Biochemistry',
    categoryLabelEn: 'Biochemistry',
    sampleType: 'Serum',
    fastingRequired: false,
    tatHours: 4,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-BIO-11',
    code: 'VIT-D3-B12',
    nameEn: 'Vitamin D3 (25-OH) & Vitamin B12 Immunoassay',
    category: 'Biochemistry',
    categoryLabelEn: 'Biochemistry',
    sampleType: 'Serum',
    fastingRequired: true,
    tatHours: 24,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-BIO-12',
    code: 'CRP-HS',
    nameEn: 'High-Sensitivity C-Reactive Protein (Infection/Inflammation)',
    category: 'Biochemistry',
    categoryLabelEn: 'Biochemistry',
    sampleType: 'Serum',
    fastingRequired: false,
    tatHours: 4,
    isEmpanelledGovt: true,
  },

  // 3. Urine / Clinical Pathology - 8 tests
  {
    id: 'TEST-URN-01',
    code: 'URINE-RM',
    nameEn: 'Urine Routine & Microscopic Examination',
    category: 'Urine',
    categoryLabelEn: 'Clinical Pathology',
    sampleType: 'Clean Catch Midstream Urine',
    fastingRequired: false,
    tatHours: 2,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-URN-02',
    code: 'UPT-RAPID',
    nameEn: 'Rapid Urine Pregnancy Card Test (hCG Detection)',
    category: 'Urine',
    categoryLabelEn: 'Clinical Pathology',
    sampleType: 'Early Morning Urine',
    fastingRequired: false,
    tatHours: 1,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-URN-03',
    code: 'URINE-ALB-SUGAR',
    nameEn: 'Urine Albumin & Sugar (Frontline Strip Method)',
    category: 'Urine',
    categoryLabelEn: 'Clinical Pathology',
    sampleType: 'Random Urine',
    fastingRequired: false,
    tatHours: 1,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-URN-04',
    code: 'UACR',
    nameEn: 'Urine Albumin-to-Creatinine Ratio (Early Diabetic Nephropathy)',
    category: 'Urine',
    categoryLabelEn: 'Clinical Pathology',
    sampleType: 'Spot Urine',
    fastingRequired: false,
    tatHours: 6,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-URN-05',
    code: '24HR-PROTEIN',
    nameEn: '24-Hour Urinary Protein Excretion (Preeclampsia / Nephrotic)',
    category: 'Urine',
    categoryLabelEn: 'Clinical Pathology',
    sampleType: '24-Hour Urine Collection',
    fastingRequired: false,
    tatHours: 24,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-URN-06',
    code: 'STOOL-OCCULT',
    nameEn: 'Stool Routine, Parasites & Occult Blood (FOBT)',
    category: 'Urine',
    categoryLabelEn: 'Clinical Pathology',
    sampleType: 'Stool Sample',
    fastingRequired: false,
    tatHours: 4,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-URN-07',
    code: 'URINE-BILE',
    nameEn: 'Urine Bile Salts (Hay\'s test) & Pigments (Fouchet\'s test)',
    category: 'Urine',
    categoryLabelEn: 'Clinical Pathology',
    sampleType: 'Fresh Urine',
    fastingRequired: false,
    tatHours: 2,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-URN-08',
    code: 'URINE-BENCE-JONES',
    nameEn: 'Bence Jones Protein Heat Coagulation Test',
    category: 'Urine',
    categoryLabelEn: 'Clinical Pathology',
    sampleType: 'Early Morning Urine',
    fastingRequired: false,
    tatHours: 8,
    isEmpanelledGovt: true,
  },

  // 4. Microbiology & Serology - 8 tests
  {
    id: 'TEST-MIC-01',
    code: 'CBNAAT-TB',
    nameEn: 'GeneXpert MTB/RIF Sputum Assay (NTEP Verified)',
    category: 'Microbiology',
    categoryLabelEn: 'Microbiology & Serology',
    sampleType: 'Early Morning Sputum (Sterile Container)',
    fastingRequired: false,
    tatHours: 4,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-MIC-02',
    code: 'SPUTUM-AFB',
    nameEn: 'Sputum Acid-Fast Bacilli (AFB) Smear Microscopy',
    category: 'Microbiology',
    categoryLabelEn: 'Microbiology & Serology',
    sampleType: 'Sputum',
    fastingRequired: false,
    tatHours: 2,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-MIC-03',
    code: 'WIDAL-SLIDE',
    nameEn: 'Widal Agglutination Reaction (Salmonella Typhi)',
    category: 'Microbiology',
    categoryLabelEn: 'Microbiology & Serology',
    sampleType: 'Serum',
    fastingRequired: false,
    tatHours: 3,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-MIC-04',
    code: 'HIV-SCREEN',
    nameEn: 'HIV 1 & 2 Rapid Triline Antibody (NACO Empanelled)',
    category: 'Microbiology',
    categoryLabelEn: 'Microbiology & Serology',
    sampleType: 'Serum / Whole Blood',
    fastingRequired: false,
    tatHours: 2,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-MIC-05',
    code: 'HBSAG-RAPID',
    nameEn: 'Hepatitis B Surface Antigen (HBsAg Screening)',
    category: 'Microbiology',
    categoryLabelEn: 'Microbiology & Serology',
    sampleType: 'Serum',
    fastingRequired: false,
    tatHours: 2,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-MIC-06',
    code: 'HCV-RAPID',
    nameEn: 'Hepatitis C Virus (HCV) Antibody Rapid Card',
    category: 'Microbiology',
    categoryLabelEn: 'Microbiology & Serology',
    sampleType: 'Serum',
    fastingRequired: false,
    tatHours: 2,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-MIC-07',
    code: 'VDRL-RPR',
    nameEn: 'Syphilis VDRL / RPR Non-Treponemal Flocculation',
    category: 'Microbiology',
    categoryLabelEn: 'Microbiology & Serology',
    sampleType: 'Serum',
    fastingRequired: false,
    tatHours: 4,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-MIC-08',
    code: 'URINE-CULTURE',
    nameEn: 'Urine Bacterial Culture & Antibiotic Susceptibility',
    category: 'Microbiology',
    categoryLabelEn: 'Microbiology & Serology',
    sampleType: 'Midstream Urine (Sterile)',
    fastingRequired: false,
    tatHours: 48,
    isEmpanelledGovt: true,
  },

  // 5. Radiology & Imaging - 8 tests
  {
    id: 'TEST-RAD-01',
    code: 'USG-ANC-SCAN',
    nameEn: 'Obstetric Level-II Anomaly Scan (20-22 Wks)',
    category: 'Radiology',
    categoryLabelEn: 'Radiology & Imaging',
    sampleType: 'Ultrasound Imaging',
    fastingRequired: false,
    tatHours: 2,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-RAD-02',
    code: 'USG-DOPPLER',
    nameEn: 'Obstetric Feto-Maternal Color Doppler Study',
    category: 'Radiology',
    categoryLabelEn: 'Radiology & Imaging',
    sampleType: 'Doppler Ultrasound',
    fastingRequired: false,
    tatHours: 3,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-RAD-03',
    code: 'XRAY-CHEST-PA',
    nameEn: 'Digital Chest Radiography (PA View)',
    category: 'Radiology',
    categoryLabelEn: 'Radiology & Imaging',
    sampleType: 'Digital X-Ray Film',
    fastingRequired: false,
    tatHours: 1,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-RAD-04',
    code: 'USG-ABD-PELVIS',
    nameEn: 'Ultrasound Whole Abdomen & Pelvis',
    category: 'Radiology',
    categoryLabelEn: 'Radiology & Imaging',
    sampleType: 'Ultrasound Imaging',
    fastingRequired: true,
    tatHours: 2,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-RAD-05',
    code: 'ECG-12LEAD',
    nameEn: '12-Lead Electrocardiogram with Automated Tele-ECG Analysis',
    category: 'Radiology',
    categoryLabelEn: 'Radiology & Imaging',
    sampleType: 'Electrocardiogram Tracing',
    fastingRequired: false,
    tatHours: 1,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-RAD-06',
    code: '2D-ECHO',
    nameEn: 'Transthoracic 2D Echocardiography with Color Flow',
    category: 'Radiology',
    categoryLabelEn: 'Radiology & Imaging',
    sampleType: 'Cardiovascular Imaging',
    fastingRequired: false,
    tatHours: 4,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-RAD-07',
    code: 'CT-HEAD-NCCT',
    nameEn: 'Non-Contrast Computed Tomography of Brain (Head NCCT)',
    category: 'Radiology',
    categoryLabelEn: 'Radiology & Imaging',
    sampleType: 'Multi-slice CT Scan',
    fastingRequired: false,
    tatHours: 2,
    isEmpanelledGovt: true,
  },
  {
    id: 'TEST-RAD-08',
    code: 'MAMMOGRAPHY',
    nameEn: 'Digital Bilateral Screening Mammography',
    category: 'Radiology',
    categoryLabelEn: 'Radiology & Imaging',
    sampleType: 'Digital Mammogram',
    fastingRequired: false,
    tatHours: 12,
    isEmpanelledGovt: true,
  },
];

export const NEARBY_LABS: DiagnosticLabFacility[] = [
  {
    id: 'LAB-01',
    nameEn: 'PHC Shirur Clinical Pathology Laboratory',
    typeEn: 'Public Primary Health Centre Laboratory',
    distanceKm: 2.3,
    operatingHours: '08:00 AM - 04:00 PM (Mon-Sat)',
    isOpenNow: true,
    isEmpanelled: true,
    isGovtOnly: true,
    hasHomeCollection: true,
    accreditation: 'NABL Certified & Public Health Free Diagnostics',
    testsAvailableCount: 32,
    turnaroundTimeLabel: '2 - 4 hours (Same Day)',
    phone: '+91 2138 222340',
    address: 'PHC Campus, Shirur - 412210',
  },
  {
    id: 'LAB-02',
    nameEn: 'Central District Hospital Diagnostics & Imaging Hub',
    typeEn: 'Apex Tertiary Public Diagnostic & Imaging Center',
    distanceKm: 42.0,
    operatingHours: '24 Hours Open (24x7 Emergency Services)',
    isOpenNow: true,
    isEmpanelled: true,
    isGovtOnly: true,
    hasHomeCollection: false,
    accreditation: 'NABL Accredited & AERB Approved Imaging',
    testsAvailableCount: 48,
    turnaroundTimeLabel: '1 - 6 hours (STAT / Urgent)',
    phone: '+91 20 2727 3400',
    address: 'Central Hospital Campus - 411027',
  },
  {
    id: 'LAB-03',
    nameEn: 'Sub-Centre Vadgaon Digital Point-of-Care Diagnostic Kit',
    typeEn: 'Village Frontline PoCT Unit (ASHA / ANM Operated)',
    distanceKm: 0.5,
    operatingHours: '08:00 AM - 06:00 PM (Daily)',
    isOpenNow: true,
    isEmpanelled: true,
    isGovtOnly: true,
    hasHomeCollection: true,
    accreditation: 'HealthWay Community Frontline Diagnostic Kit',
    testsAvailableCount: 14,
    turnaroundTimeLabel: '10 - 15 mins (Instant PoCT)',
    phone: '+91 2138 289011',
    address: 'Community Centre, Vadgaon, Shirur',
  },
  {
    id: 'LAB-04',
    nameEn: 'Shirur Block Public Health Laboratory',
    typeEn: 'Sub-District Public Health Reference Lab',
    distanceKm: 4.1,
    operatingHours: '09:00 AM - 05:00 PM (Mon-Sat)',
    isOpenNow: true,
    isEmpanelled: true,
    isGovtOnly: true,
    hasHomeCollection: true,
    accreditation: 'IDSP & NVBDCP Surveillance Accredited',
    testsAvailableCount: 28,
    turnaroundTimeLabel: '4 - 8 hours',
    phone: '+91 2138 222108',
    address: 'Sub-District Hospital Campus, Shirur',
  },
  {
    id: 'LAB-05',
    nameEn: 'Sahyadri Empanelled Rural Diagnostic Center, Chakan',
    typeEn: 'Empanelled NABL Partner Lab (PPP Initiative)',
    distanceKm: 18.5,
    operatingHours: '07:00 AM - 09:00 PM (All 7 Days)',
    isOpenNow: true,
    isEmpanelled: true,
    isGovtOnly: false,
    hasHomeCollection: true,
    accreditation: 'NABL ISO 15189:2022 Empanelled',
    testsAvailableCount: 46,
    turnaroundTimeLabel: '2 - 6 hours',
    phone: '+91 2135 278900',
    address: 'Chakan-Talegaon Road, Chakan - 410501',
  },
  {
    id: 'LAB-06',
    nameEn: 'Metropolis Rural Sample Collection Center, Shirur',
    typeEn: 'Private NABL Diagnostic Collection Desk',
    distanceKm: 3.8,
    operatingHours: '07:30 AM - 02:00 PM (Mon-Sat)',
    isOpenNow: false,
    isEmpanelled: false,
    isGovtOnly: false,
    hasHomeCollection: true,
    accreditation: 'CAP & NABL Accredited Private',
    testsAvailableCount: 42,
    turnaroundTimeLabel: '12 - 24 hours',
    phone: '+91 2138 224500',
    address: 'Main Market, Shirur',
  },
];

const STORAGE_ORDERS_KEY = 'hw_diagnostic_orders_v1';

const INITIAL_ORDERS: TestOrderItem[] = [
  {
    id: 'ORD-20240616-8812',
    patientId: 'PT-001',
    patientNameEn: 'Sunita Ramchandra Jadhav',
    patientPhone: '9822304912',
    patientAge: 28,
    patientGender: 'Female',
    abhaId: 'HW-24-00000001',

    prescribedByDoctorEn: 'Dr. Meera Deshmukh (MO, PHC Shirur)',
    facilityEn: 'PHC Shirur',

    targetLabId: 'LAB-01',
    targetLabNameEn: 'PHC Shirur Clinical Pathology Laboratory',

    tests: [
      CATALOG_TESTS.find(t => t.code === 'CBC')!,
      CATALOG_TESTS.find(t => t.code === 'URINE-RM')!,
    ],
    priority: 'ROUTINE',
    collectionMethod: 'AT_FACILITY',
    clinicalNotes: 'ANC 3rd trimester routine workup. Checking Hb response to iron tablets.',

    status: 'COMPLETED',
    createdAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 18 * 3600 * 1000).toISOString(),
    barcode: 'HW-LAB-849201',

    sampleCollectedAt: '16 Jun, 09:30 AM',
    inTransitAt: '16 Jun, 09:40 AM',
    processingAt: '16 Jun, 10:15 AM',
    completedAt: '16 Jun, 12:30 PM',

    hasCriticalValue: false,
    results: [
      {
        parameterId: 'p1',
        name: 'Hemoglobin (Hb)',
        value: '10.2',
        unit: 'g/dL',
        referenceRange: '12.0 - 15.5',
        flag: 'BORDERLINE',
        criticalReasonEn: 'Mild anemia, continuation of IFA recommended',
      },
      {
        parameterId: 'p2',
        name: 'Total Leucocyte Count (WBC)',
        value: '8,200',
        unit: '/cu.mm',
        referenceRange: '4,000 - 11,000',
        flag: 'NORMAL',
      },
      {
        parameterId: 'p3',
        name: 'Platelet Count',
        value: '2.4',
        unit: 'Lakh/cu.mm',
        referenceRange: '1.5 - 4.5',
        flag: 'NORMAL',
      },
      {
        parameterId: 'p4',
        name: 'Urine Albumin (Protein)',
        value: 'Nil',
        unit: 'Dipstick',
        referenceRange: 'Nil / Negative',
        flag: 'NORMAL',
      },
      {
        parameterId: 'p5',
        name: 'Urine Pus Cells',
        value: '1 - 2',
        unit: '/HPF',
        referenceRange: '0 - 5',
        flag: 'NORMAL',
      },
    ],
    overallImpressionEn: 'Mild nutritional anemia (Hb 10.2 g/dL). No proteinuria or infection detected.',
    verifiedByPathologistEn: 'Dr. Sanjay Kale (MD Pathology, Reg. No. 48921)',
    nablCertNumber: 'NABL-MC-28491-HW',
    abhaRecordSyncId: 'ABHA-FHIR-DIAG-2024-884920',
    pdfDownloadUrl: '/reports/DIAG-2024-8812.pdf',
  },
  {
    id: 'ORD-20240616-9934',
    patientId: 'PT-002',
    patientNameEn: 'Mahadev Vitthal Patil',
    patientPhone: '9822451001',
    patientAge: 58,
    patientGender: 'Male',
    abhaId: 'HW-24-00000002',

    prescribedByDoctorEn: 'Dr. Meera Deshmukh',
    facilityEn: 'PHC Shirur',

    targetLabId: 'LAB-02',
    targetLabNameEn: 'Central District Hospital Diagnostics & Imaging Hub',

    tests: [
      CATALOG_TESTS.find(t => t.code === 'TROP-I-STAT')!,
      CATALOG_TESTS.find(t => t.code === 'RBS-STAT')!,
      CATALOG_TESTS.find(t => t.code === 'KFT-RFT')!,
    ],
    priority: 'STAT',
    collectionMethod: 'AT_FACILITY',
    clinicalNotes: 'Severe chest pain with diabetes. Emergency rule out myocardial infarction.',

    status: 'COMPLETED',
    createdAt: new Date(Date.now() - 5 * 3600 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
    barcode: 'HW-LAB-992014',

    sampleCollectedAt: '16 Jun, 08:45 AM',
    inTransitAt: '16 Jun, 08:50 AM',
    processingAt: '16 Jun, 09:00 AM',
    completedAt: '16 Jun, 09:40 AM',

    hasCriticalValue: true,
    results: [
      {
        parameterId: 'cp1',
        name: 'Cardiac Troponin I (hs-cTnI)',
        value: '148.5',
        unit: 'pg/mL',
        referenceRange: '< 19.8 (99th percentile)',
        flag: 'CRITICAL',
        criticalReasonEn: 'CRITICAL ALERT: Strongly indicates acute myocardial necrosis',
      },
      {
        parameterId: 'cp2',
        name: 'Random Blood Glucose',
        value: '382',
        unit: 'mg/dL',
        referenceRange: '70 - 140',
        flag: 'CRITICAL',
        criticalReasonEn: 'CRITICAL ALERT: Severe Hyperglycemia (Risk of DKA)',
      },
      {
        parameterId: 'cp3',
        name: 'Serum Creatinine',
        value: '1.4',
        unit: 'mg/dL',
        referenceRange: '0.7 - 1.2',
        flag: 'BORDERLINE',
        criticalReasonEn: 'Mild renal elevation',
      },
    ],
    overallImpressionEn: 'CRITICAL FINDINGS: Elevated Troponin I (148.5 pg/mL) confirming Acute Coronary Syndrome. Severe hyperglycaemia. Immediate tertiary ICCU transfer required.',
    verifiedByPathologistEn: 'Dr. Aniruddha Kulkarni (Chief Pathologist, Central District Hospital)',
    nablCertNumber: 'NABL-MC-99410-HW',
    abhaRecordSyncId: 'ABHA-FHIR-DIAG-2024-992014',
    pdfDownloadUrl: '/reports/DIAG-2024-9934.pdf',
  },
  {
    id: 'ORD-20240616-5521',
    patientId: 'PT-003',
    patientNameEn: 'Rukmini Baban Shinde',
    patientPhone: '9822890043',
    patientAge: 42,
    patientGender: 'Female',
    abhaId: 'HW-24-00000003',

    prescribedByDoctorEn: 'Dr. Meera Deshmukh',
    facilityEn: 'PHC Shirur',

    targetLabId: 'LAB-02',
    targetLabNameEn: 'Central District Hospital Diagnostics & Imaging Hub',

    tests: [
      CATALOG_TESTS.find(t => t.code === 'CBNAAT-TB')!,
      CATALOG_TESTS.find(t => t.code === 'LFT')!,
    ],
    priority: 'URGENT',
    collectionMethod: 'HOME_COLLECTION',
    clinicalNotes: 'TB DOTS follow-up. Sputum CBNAAT GeneXpert and monitoring anti-TB drug hepatotoxicity.',

    status: 'PROCESSING',
    createdAt: new Date(Date.now() - 8 * 3600 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    barcode: 'HW-LAB-110293',

    sampleCollectedAt: '16 Jun, 07:30 AM (ASHA Chhaya Shinde)',
    inTransitAt: '16 Jun, 09:00 AM (Cold Chain Van)',
    processingAt: '16 Jun, 12:00 PM (GeneXpert Run)',
    hasCriticalValue: false,
  },
  {
    id: 'ORD-20240616-2241',
    patientId: 'PT-001',
    patientNameEn: 'Sunita Ramchandra Jadhav',
    patientPhone: '9822304912',
    patientAge: 28,
    patientGender: 'Female',
    abhaId: 'HW-24-00000001',

    prescribedByDoctorEn: 'Dr. Meera Deshmukh',
    facilityEn: 'PHC Shirur',

    targetLabId: 'LAB-02',
    targetLabNameEn: 'Central District Hospital Diagnostics & Imaging Hub',

    tests: [
      CATALOG_TESTS.find(t => t.code === 'USG-DOPPLER')!,
    ],
    priority: 'URGENT',
    collectionMethod: 'VISIT_LAB',
    clinicalNotes: 'Obstetric Color Doppler for fetal growth restriction (FGR) and umbilical artery velocity waveform.',

    status: 'SAMPLE_COLLECTED',
    createdAt: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 3600 * 1000).toISOString(),
    barcode: 'HW-RAD-394012',

    sampleCollectedAt: '16 Jun, 11:00 AM (Check-in Completed)',
    hasCriticalValue: false,
  },
];

class DiagnosticService {
  private orders: TestOrderItem[] = [];

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const stored = localStorage.getItem(STORAGE_ORDERS_KEY);
      if (stored) {
        this.orders = JSON.parse(stored);
      } else {
        this.orders = INITIAL_ORDERS;
        this.saveToStorage();
      }
    } catch {
      this.orders = INITIAL_ORDERS;
    }
  }

  private saveToStorage() {
    try {
      localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(this.orders));
    } catch {
      // storage fallback
    }
  }

  public getAllOrders(): TestOrderItem[] {
    return [...this.orders];
  }

  public getOrderById(id: string): TestOrderItem | undefined {
    return this.orders.find(o => o.id === id);
  }

  public getOrdersByPatientId(patientId: string): TestOrderItem[] {
    return this.orders.filter(o => o.patientId === patientId);
  }

  public getAvailableTests(): CatalogTestItem[] {
    return CATALOG_TESTS;
  }

  public getNearbyLabs(): DiagnosticLabFacility[] {
    return NEARBY_LABS;
  }

  public createTestOrder(
    data: Omit<TestOrderItem, 'id' | 'createdAt' | 'updatedAt' | 'barcode' | 'status' | 'hasCriticalValue'>
  ): TestOrderItem {
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const rand = Math.floor(1000 + Math.random() * 9000);
    const orderId = `ORD-${dateStr}-${rand}`;
    const barcode = `HW-LAB-${Math.floor(100000 + Math.random() * 900000)}`;
    const nowIso = new Date().toISOString();

    const newOrder: TestOrderItem = {
      ...data,
      id: orderId,
      barcode,
      status: 'ORDERED',
      createdAt: nowIso,
      updatedAt: nowIso,
      hasCriticalValue: false,
    };

    this.orders = [newOrder, ...this.orders];
    this.saveToStorage();
    return newOrder;
  }

  public updateOrderStatus(orderId: string, newStatus: TestOrderStatus): TestOrderItem | null {
    const order = this.orders.find(o => o.id === orderId);
    if (!order) return null;

    order.status = newStatus;
    order.updatedAt = new Date().toISOString();

    if (newStatus === 'SAMPLE_COLLECTED' && !order.sampleCollectedAt) {
      order.sampleCollectedAt = 'Just now';
    } else if (newStatus === 'IN_TRANSIT' && !order.inTransitAt) {
      order.inTransitAt = 'Just now';
    } else if (newStatus === 'PROCESSING' && !order.processingAt) {
      order.processingAt = 'Just now';
    } else if (newStatus === 'COMPLETED') {
      order.completedAt = 'Just now';
      if (!order.results || order.results.length === 0) {
        order.results = [
          {
            parameterId: 'p-gen-1',
            name: `${order.tests[0]?.nameEn || 'Diagnostic Parameter'}`,
            value: 'Normal / Non-Reactive',
            unit: 'Index',
            referenceRange: 'Standard Normal Reference',
            flag: 'NORMAL',
          },
        ];
        order.overallImpressionEn = 'Verified results within biological reference intervals.';
        order.verifiedByPathologistEn = 'Dr. Sanjay Kale (MD Pathology)';
        order.nablCertNumber = 'NABL-MC-28491-HW';
        order.abhaRecordSyncId = `ABHA-FHIR-DIAG-${Date.now()}`;
      }
    }

    this.saveToStorage();
    return order;
  }

  public uploadLabResult(
    orderId: string,
    results: ParameterResult[],
    impressionEn: string,
    verifiedByEn: string
  ): TestOrderItem | null {
    const order = this.orders.find(o => o.id === orderId);
    if (!order) return null;

    const hasCritical = results.some(r => r.flag === 'CRITICAL');

    order.status = 'COMPLETED';
    order.updatedAt = new Date().toISOString();
    order.completedAt = 'Today';
    order.results = results;
    order.hasCriticalValue = hasCritical;
    order.overallImpressionEn = impressionEn;
    order.verifiedByPathologistEn = verifiedByEn;
    order.nablCertNumber = 'NABL-MC-28491-HW';
    order.abhaRecordSyncId = `ABHA-FHIR-DIAG-${Date.now()}`;
    order.pdfDownloadUrl = `/reports/${order.id}.pdf`;

    this.saveToStorage();
    return order;
  }

  public resetToDefaults(): void {
    this.orders = INITIAL_ORDERS;
    this.saveToStorage();
  }
}

export const diagnosticService = new DiagnosticService();
