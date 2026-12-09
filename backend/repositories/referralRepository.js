/**
 * Referral Repository - Pure Data Access & Seed Store
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const { ReferralStages, UrgencyLevels } = require('../models/Referral');

const referralsStore = [
  {
    referralId: 'REF-20240616-1192',
    token: 'REF-20240616-1192',
    patientId: 'PAT-001',
    patientNameEn: 'Aniket Rahul Bhosale (Infant)',
    age: '2 months',
    gender: 'Male',
    conditionEn: 'Neonatal Sepsis & Hyperbilirubinemia',
    urgency: 'EMERGENCY',
    sourceFacility: 'PHC Wagholi',
    sourceDoctor: 'Dr. Priya Sharma',
    targetHospital: 'Central District Hospital',
    targetDepartment: 'NICU / Pediatrics',
    stage: 'IN_TRANSIT',
    assignedAmbulance: 'AMB-1080',
    createdAt: new Date(Date.now() - 3.5 * 3600 * 1000).toISOString(),
    notes: 'Urgent phototherapy and IV antibiotics required'
  },
  {
    referralId: 'REF-20240616-2045',
    token: 'REF-20240616-2045',
    patientId: 'PAT-002',
    patientNameEn: 'Sunita Ramchandra Jadhav',
    age: '26',
    gender: 'Female',
    conditionEn: 'Severe Gestational Hypertension & Pre-eclampsia (34w)',
    urgency: 'EMERGENCY',
    sourceFacility: 'PHC Wagholi',
    sourceDoctor: 'Dr. Priya Sharma',
    targetHospital: 'Regional General Hospital',
    targetDepartment: 'Obstetrics & High-Risk Delivery',
    stage: 'ACCEPTED',
    assignedAmbulance: 'AMB-1081',
    createdAt: new Date(Date.now() - 1.2 * 3600 * 1000).toISOString(),
    notes: 'BP 165/110 mmHg, loading MgSO4 administered before dispatch'
  },
  {
    referralId: 'REF-20240616-3381',
    token: 'REF-20240616-3381',
    patientId: 'PAT-003',
    patientNameEn: 'Tukaram Baban Patil',
    age: '54',
    gender: 'Male',
    conditionEn: 'Suspected MDR Pulmonary Tuberculosis with Hemoptysis',
    urgency: 'URGENT',
    sourceFacility: 'PHC Shirur',
    sourceDoctor: 'Dr. Anand Shinde',
    targetHospital: 'Central District Hospital (Chest Ward)',
    targetDepartment: 'Pulmonology / NTEP Centre',
    stage: 'NOTIFIED',
    createdAt: new Date(Date.now() - 5 * 3600 * 1000).toISOString(),
    notes: 'Sputum positive, chest X-ray bilateral infiltration'
  },
  {
    referralId: 'REF-20240616-4102',
    token: 'REF-20240616-4102',
    patientId: 'PAT-004',
    patientNameEn: 'Savita Ramesh Kamble',
    age: '32',
    gender: 'Female',
    conditionEn: 'Acute Appendicitis with Localized Peritonitis',
    urgency: 'URGENT',
    sourceFacility: 'PHC Lohegaon',
    sourceDoctor: 'Dr. Amit Kulkarni',
    targetHospital: 'CHC Kharadi',
    targetDepartment: 'General Surgery',
    stage: 'ADMITTED',
    createdAt: new Date(Date.now() - 8 * 3600 * 1000).toISOString(),
    notes: 'Ultrasound confirmed inflamed appendix; scheduled for emergency appendectomy'
  },
  {
    referralId: 'REF-20240616-5290',
    token: 'REF-20240616-5290',
    patientId: 'PAT-005',
    patientNameEn: 'Shankar Mahadev Gholap',
    age: '62',
    gender: 'Male',
    conditionEn: 'Diabetic Foot Ulcer Grade 3 & Peripheral Neuropathy',
    urgency: 'ROUTINE',
    sourceFacility: 'Vadgaon SC',
    sourceDoctor: 'Jaya Deshmukh (ASHA)',
    targetHospital: 'PHC Shirur',
    targetDepartment: 'NCD Clinic',
    stage: 'COMPLETED',
    createdAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
    notes: 'Debridement completed; antibiotic regimen and insulin dosage adjusted'
  }
];

const remindersLog = [];
const escalationsLog = [];

/**
 * Repository managing referral records, reminder logs, and escalations.
 */
const referralRepository = {
  STAGES: ReferralStages,
  URGENCY_LEVELS: UrgencyLevels,

  /**
   * Returns a shallow copy of all referral records.
   * @returns {Array<object>}
   */
  findAll() {
    return [...referralsStore];
  },

  /**
   * Finds a referral by referralId or token (case-insensitive).
   * @param {string} idOrToken
   * @returns {object | null}
   */
  findByIdOrToken(idOrToken) {
    if (!idOrToken) return null;
    const normalized = String(idOrToken).trim().toUpperCase();
    return (
      referralsStore.find(
        (r) => r.referralId.toUpperCase() === normalized || r.token.toUpperCase() === normalized
      ) || null
    );
  },

  /**
   * Finds referrals matching a patient ID or patient name substring.
   * @param {string} patientQuery
   * @returns {Array<object>}
   */
  findByPatient(patientQuery) {
    const pid = String(patientQuery || '').trim().toLowerCase();
    return referralsStore.filter(
      (r) =>
        r.patientId.toLowerCase() === pid ||
        r.patientNameEn.toLowerCase().includes(pid)
    );
  },

  /**
   * Inserts a newly created referral at the head of the store.
   * @param {object} referral
   * @returns {object}
   */
  create(referral) {
    referralsStore.unshift(referral);
    return referral;
  },

  /**
   * Updates an existing referral found by referralId or token.
   * @param {string} idOrToken
   * @param {Partial<object>} updates
   * @returns {object | null}
   */
  updateByIdOrToken(idOrToken, updates) {
    const existing = this.findByIdOrToken(idOrToken);
    if (!existing) return null;
    Object.assign(existing, updates);
    return existing;
  },

  /**
   * Appends a reminder record to the repository log.
   * @param {object} reminder
   * @returns {object}
   */
  addReminder(reminder) {
    remindersLog.push(reminder);
    return reminder;
  },

  /**
   * Appends an escalation ticket record to the repository log.
   * @param {object} ticket
   * @returns {object}
   */
  addEscalation(ticket) {
    escalationsLog.push(ticket);
    return ticket;
  }
};

module.exports = referralRepository;
