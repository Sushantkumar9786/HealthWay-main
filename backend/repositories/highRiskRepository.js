/**
 * High-Risk Cohort Repository - Pure Data Access & Seed Store
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const highRiskCohort = [
  {
    patientId: 'HRP-101',
    abhaId: 'HW-24-00000001',
    nameEn: 'Sunita Ramchandra Jadhav',
    age: '26',
    gender: 'Female',
    village: 'Wagholi',
    subCentre: 'Wagholi SC',
    facility: 'PHC Wagholi',
    category: 'Maternal High-Risk',
    conditionEn: 'Severe Pre-eclampsia & Gestational Hypertension (32w)',
    severity: 'CRITICAL',
    urgency: 'EMERGENCY',
    assignedAsha: 'Prachi Patil',
    assignedAshaUsername: 'prachi-ashaworker',
    assignedAshaPhone: '9822101001',
    vitals: { bp: '160/105', pulse: 88, weight: 62, hemoglobin: '8.4 g/dL', bloodSugar: 98 },
    medicineAdherence: 90,
    lastVisitDate: new Date(Date.now() - 3 * 86400 * 1000).toISOString(),
    nextScheduledDate: new Date(Date.now() + 2 * 86400 * 1000).toISOString(),
    isOverdue: false,
    escalationLevel: 'NONE',
    visits: [
      {
        date: new Date(Date.now() - 3 * 86400 * 1000).toISOString(),
        bp: '160/105',
        adherence: 90,
        dangerSigns: ['Swollen ankles', 'Mild headache'],
        loggedBy: 'Prachi Patil (ASHA)'
      }
    ]
  },
  {
    patientId: 'HRP-102',
    abhaId: 'HW-24-00000002',
    nameEn: 'Ramesh Shankar Jadhav',
    age: '58',
    gender: 'Male',
    village: 'Kharadi',
    subCentre: 'Kharadi SC',
    facility: 'PHC Kharadi',
    category: 'Chronic NCD',
    conditionEn: 'Uncontrolled Type 2 Diabetes with Peripheral Neuropathy & HTN',
    severity: 'HIGH',
    urgency: 'URGENT',
    assignedAsha: 'Rohit Kamble',
    assignedAshaUsername: 'rohit-ashaworker',
    assignedAshaPhone: '9822101002',
    vitals: { bp: '155/95', pulse: 76, weight: 72, bloodSugar: 242 },
    medicineAdherence: 74,
    lastVisitDate: new Date(Date.now() - 14 * 86400 * 1000).toISOString(),
    nextScheduledDate: new Date(Date.now() - 2 * 86400 * 1000).toISOString(),
    isOverdue: true,
    escalationLevel: 'MO_ESCALATED',
    visits: [
      {
        date: new Date(Date.now() - 14 * 86400 * 1000).toISOString(),
        bp: '155/95',
        adherence: 74,
        dangerSigns: ['Tingling in feet', 'Nocturia'],
        loggedBy: 'Rohit Kamble (ASHA)'
      }
    ]
  },
  {
    patientId: 'HRP-103',
    abhaId: 'HW-24-00000003',
    nameEn: 'Lata Anant Kamble',
    age: '22',
    gender: 'Female',
    village: 'Lohegaon',
    subCentre: 'Lohegaon SC',
    facility: 'PHC Lohegaon',
    category: 'Maternal High-Risk',
    conditionEn: 'Severe Gestational Anemia (Hb 7.1 g/dL, 28w)',
    severity: 'CRITICAL',
    urgency: 'EMERGENCY',
    assignedAsha: 'Anjali Shinde',
    assignedAshaUsername: 'anjali-ashaworker',
    assignedAshaPhone: '9822101003',
    vitals: { bp: '110/70', pulse: 94, weight: 46, hemoglobin: '7.1 g/dL' },
    medicineAdherence: 65,
    lastVisitDate: new Date(Date.now() - 5 * 86400 * 1000).toISOString(),
    nextScheduledDate: new Date(Date.now() + 1 * 86400 * 1000).toISOString(),
    isOverdue: false,
    escalationLevel: 'NONE',
    visits: []
  },
  {
    patientId: 'HRP-104',
    abhaId: 'HW-24-00000004',
    nameEn: 'Baby Aarav Sachin Shinde (Infant)',
    age: '11 months',
    gender: 'Male',
    village: 'Lohegaon',
    subCentre: 'Lohegaon SC',
    facility: 'PHC Lohegaon',
    category: 'Child Nutrition',
    conditionEn: 'Severe Acute Malnutrition (SAM, Weight 6.1 kg, MUAC 11.2 cm)',
    severity: 'HIGH',
    urgency: 'URGENT',
    assignedAsha: 'Anjali Shinde',
    assignedAshaUsername: 'anjali-ashaworker',
    assignedAshaPhone: '9822101003',
    vitals: { weight: 6.1, muac: '11.2 cm', height: '68 cm' },
    medicineAdherence: 85,
    lastVisitDate: new Date(Date.now() - 2 * 86400 * 1000).toISOString(),
    nextScheduledDate: new Date(Date.now() + 4 * 86400 * 1000).toISOString(),
    isOverdue: false,
    escalationLevel: 'NONE',
    visits: []
  },
  {
    patientId: 'HRP-105',
    abhaId: 'HW-24-00000005',
    nameEn: 'Tukaram Baban Patil',
    age: '54',
    gender: 'Male',
    village: 'Vadgaon',
    subCentre: 'Vadgaon SC',
    facility: 'PHC Shirur',
    category: 'Infectious Disease',
    conditionEn: 'Active Pulmonary Tuberculosis under NTEP DOTS',
    severity: 'HIGH',
    urgency: 'URGENT',
    assignedAsha: 'Jaya Deshmukh',
    assignedAshaUsername: 'jaya-ashaworker',
    assignedAshaPhone: '9822101004',
    vitals: { weight: 48, spo2: 96, temperature: '99.2 F' },
    medicineAdherence: 95,
    lastVisitDate: new Date(Date.now() - 1 * 86400 * 1000).toISOString(),
    nextScheduledDate: new Date(Date.now() + 6 * 86400 * 1000).toISOString(),
    isOverdue: false,
    escalationLevel: 'NONE',
    visits: []
  },
  {
    patientId: 'HRP-106',
    abhaId: 'HW-24-00000006',
    nameEn: 'Parvati Dnyaneshwar Pawar',
    age: '68',
    gender: 'Female',
    village: 'Wagholi',
    subCentre: 'Wagholi SC',
    facility: 'PHC Wagholi',
    category: 'Geriatric Cardiac',
    conditionEn: 'Congestive Cardiac Failure & Chronic Hypertension',
    severity: 'CRITICAL',
    urgency: 'EMERGENCY',
    assignedAsha: 'Prachi Patil',
    assignedAshaUsername: 'prachi-ashaworker',
    assignedAshaPhone: '9822101001',
    vitals: { bp: '170/110', pulse: 82, spo2: 93 },
    medicineAdherence: 80,
    lastVisitDate: new Date(Date.now() - 10 * 86400 * 1000).toISOString(),
    nextScheduledDate: new Date(Date.now() - 3 * 86400 * 1000).toISOString(),
    isOverdue: true,
    escalationLevel: 'DHO_ESCALATED',
    visits: []
  },
  {
    patientId: 'HRP-107',
    abhaId: 'HW-24-00000007',
    nameEn: 'Meena Santosh Bhosale',
    age: '24',
    gender: 'Female',
    village: 'Kharadi',
    subCentre: 'Kharadi SC',
    facility: 'PHC Kharadi',
    category: 'Maternal High-Risk',
    conditionEn: 'Primigravida with Gestational Diabetes Mellitus (GDM 26w)',
    severity: 'MEDIUM',
    urgency: 'ROUTINE',
    assignedAsha: 'Rohit Kamble',
    assignedAshaUsername: 'rohit-ashaworker',
    assignedAshaPhone: '9822101002',
    vitals: { bp: '118/76', fastingSugar: 128, ppSugar: 172 },
    medicineAdherence: 88,
    lastVisitDate: new Date(Date.now() - 4 * 86400 * 1000).toISOString(),
    nextScheduledDate: new Date(Date.now() + 3 * 86400 * 1000).toISOString(),
    isOverdue: false,
    escalationLevel: 'NONE',
    visits: []
  },
  {
    patientId: 'HRP-108',
    abhaId: 'HW-24-00000008',
    nameEn: 'Eknath Vishnu Shinde',
    age: '49',
    gender: 'Male',
    village: 'Vadgaon',
    subCentre: 'Vadgaon SC',
    facility: 'PHC Shirur',
    category: 'Chronic NCD',
    conditionEn: 'Chronic Kidney Disease Stage 3 & Resistant Hypertension',
    severity: 'HIGH',
    urgency: 'URGENT',
    assignedAsha: 'Jaya Deshmukh',
    assignedAshaUsername: 'jaya-ashaworker',
    assignedAshaPhone: '9822101004',
    vitals: { bp: '162/98', serumCreatinine: '2.1 mg/dL' },
    medicineAdherence: 82,
    lastVisitDate: new Date(Date.now() - 6 * 86400 * 1000).toISOString(),
    nextScheduledDate: new Date(Date.now() + 1 * 86400 * 1000).toISOString(),
    isOverdue: false,
    escalationLevel: 'NONE',
    visits: []
  }
];

/**
 * Repository managing the high-risk patient surveillance cohort.
 */
const highRiskRepository = {
  /**
   * Returns all high-risk cohort records.
   * @returns {Array<object>}
   */
  findAll() {
    return [...highRiskCohort];
  },

  /**
   * Finds a patient by patientId or ABHA ID (case-insensitive).
   * @param {string} idOrAbha
   * @returns {object | null}
   */
  findByIdOrAbha(idOrAbha) {
    if (!idOrAbha) return null;
    const normalized = String(idOrAbha).trim().toUpperCase();
    return (
      highRiskCohort.find(
        (p) => p.patientId.toUpperCase() === normalized || p.abhaId.toUpperCase() === normalized
      ) || null
    );
  },

  /**
   * Inserts a new high-risk patient record at the head of the cohort.
   * @param {object} patient
   * @returns {object}
   */
  create(patient) {
    highRiskCohort.unshift(patient);
    return patient;
  },

  /**
   * Finds all patients currently overdue for follow-up based on `isOverdue` flag or past `nextScheduledDate`.
   * @param {number} [nowMs=Date.now()]
   * @returns {Array<object>}
   */
  findOverduePatients(nowMs = Date.now()) {
    return highRiskCohort.filter((p) => {
      if (p.isOverdue) return true;
      if (p.nextScheduledDate) {
        const scheduledMs = new Date(p.nextScheduledDate).getTime();
        return Number.isFinite(scheduledMs) && scheduledMs < nowMs;
      }
      return false;
    });
  }
};

module.exports = highRiskRepository;
