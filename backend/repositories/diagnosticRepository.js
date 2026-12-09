/**
 * Diagnostic Repository - Pure Data Access & Seed Store
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const ordersStore = [
  {
    orderId: 'ORD-2024-001',
    barcode: 'HW-LAB-849201',
    patientId: 'PAT-002',
    patientNameEn: 'Sunita Ramchandra Jadhav',
    testCode: 'CBC-01',
    testNameEn: 'Complete Blood Count (CBC) with Platelets',
    category: 'Hematology',
    status: 'COMPLETED',
    facilityId: 'FAC001',
    facilityName: 'PHC Wagholi',
    prescribedBy: 'Dr. Anand Shinde',
    hasCriticalValue: true,
    results: {
      hemoglobin: '8.4 g/dL (Low)',
      wbc: '11,200 /uL',
      platelets: '185,000 /uL',
      rbc: '3.4 million/uL',
      hematocrit: '26%'
    },
    impression: 'Moderate Microcytic Hypochromic Anemia in 32w ANC pregnancy',
    verifiedBy: 'Dr. Priya Sharma (Pathologist)',
    orderedAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
    completedAt: new Date(Date.now() - 4 * 3600 * 1000).toISOString()
  },
  {
    orderId: 'ORD-2024-002',
    barcode: 'HW-LAB-849202',
    patientId: 'PAT-003',
    patientNameEn: 'Tukaram Baban Patil',
    testCode: 'TB-CBNAAT',
    testNameEn: 'Sputum GeneXpert / CBNAAT (Tuberculosis)',
    category: 'Microbiology',
    status: 'COMPLETED',
    facilityId: 'FAC004',
    facilityName: 'PHC Shirur',
    prescribedBy: 'Dr. Anand Shinde',
    hasCriticalValue: true,
    results: {
      mtbDetected: 'DETECTED (HIGH)',
      rifampicinResistance: 'NOT DETECTED (Sensitive)'
    },
    impression: 'Active Pulmonary Mycobacterium Tuberculosis (Rif-Sensitive)',
    verifiedBy: 'Senior Microbiologist, Central TB Reference Lab',
    orderedAt: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
    completedAt: new Date(Date.now() - 12 * 3600 * 1000).toISOString()
  },
  {
    orderId: 'ORD-2024-003',
    barcode: 'HW-LAB-849203',
    patientId: 'PAT-005',
    patientNameEn: 'Shankar Mahadev Gholap',
    testCode: 'HBA1C-01',
    testNameEn: 'HbA1c Glycated Hemoglobin',
    category: 'Biochemistry',
    status: 'PROCESSING',
    facilityId: 'FAC002',
    facilityName: 'CHC Kharadi',
    prescribedBy: 'Dr. Rahul Desai',
    hasCriticalValue: false,
    orderedAt: new Date(Date.now() - 6 * 3600 * 1000).toISOString()
  },
  {
    orderId: 'ORD-2024-004',
    barcode: 'HW-LAB-849204',
    patientId: 'PAT-001',
    patientNameEn: 'Aniket Rahul Bhosale (Infant)',
    testCode: 'BIL-SERUM',
    testNameEn: 'Serum Bilirubin (Total & Direct)',
    category: 'Biochemistry',
    status: 'COLLECTED',
    facilityId: 'FAC001',
    facilityName: 'PHC Wagholi',
    prescribedBy: 'Dr. Priya Sharma',
    hasCriticalValue: false,
    orderedAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString()
  }
];

const labsStore = [
  {
    labId: 'LAB-01',
    nameEn: 'Central Public Health Laboratory',
    type: 'PUBLIC',
    address: 'Central District Hospital Campus - 411027',
    phone: '020-25881234',
    accreditation: 'NABL Certified (ISO 15189)',
    empanelled: true,
    govtOnly: true,
    homeCollection: false,
    openNow: true,
    turnaroundHours: 12
  },
  {
    labId: 'LAB-02',
    nameEn: 'PHC Wagholi Clinical Pathology Section',
    type: 'PUBLIC',
    address: 'Wagholi Main Road - 412207',
    phone: '020-27051234',
    accreditation: 'HealthWay Network Quality Standard',
    empanelled: true,
    govtOnly: true,
    homeCollection: false,
    openNow: true,
    turnaroundHours: 4
  },
  {
    labId: 'LAB-03',
    nameEn: 'CHC Kharadi Automated Laboratory Unit',
    type: 'PUBLIC',
    address: 'Kharadi Bypass Road - 411014',
    phone: '020-27051111',
    accreditation: 'NABL Empanelled',
    empanelled: true,
    govtOnly: true,
    homeCollection: false,
    openNow: true,
    turnaroundHours: 6
  },
  {
    labId: 'LAB-04',
    nameEn: 'Metropolis Health Rural Diagnostics Hub',
    type: 'PPP_EMPANELLED',
    address: 'Nagar Road, Wagholi',
    phone: '020-66224400',
    accreditation: 'CAP & NABL Accredited',
    empanelled: true,
    govtOnly: false,
    homeCollection: true,
    openNow: true,
    turnaroundHours: 8
  },
  {
    labId: 'LAB-05',
    nameEn: 'Shirur Rural Hospital Diagnostic Center',
    type: 'PUBLIC',
    address: 'Shirur Medical Zone - 412210',
    phone: '02138-222100',
    accreditation: 'HealthWay Quality Standard',
    empanelled: true,
    govtOnly: true,
    homeCollection: false,
    openNow: true,
    turnaroundHours: 6
  },
  {
    labId: 'LAB-06',
    nameEn: 'Suburban Diagnostics Empanelled Phlebotomy',
    type: 'PPP_EMPANELLED',
    address: 'Lohegaon Road',
    phone: '020-26631100',
    accreditation: 'NABL ISO 15189',
    empanelled: true,
    govtOnly: false,
    homeCollection: true,
    openNow: true,
    turnaroundHours: 10
  }
];

const testsCatalog = [
  { code: 'CBC-01', nameEn: 'Complete Blood Count (CBC)', category: 'Hematology', fasting: false, tatHours: 4 },
  { code: 'HB-01', nameEn: 'Hemoglobin (Hb)', category: 'Hematology', fasting: false, tatHours: 1 },
  { code: 'BG-01', nameEn: 'Blood Group & Rh Type', category: 'Hematology', fasting: false, tatHours: 2 },
  { code: 'HBA1C-01', nameEn: 'HbA1c Glycated Hemoglobin', category: 'Biochemistry', fasting: false, tatHours: 6 },
  { code: 'FBS-01', nameEn: 'Fasting Blood Sugar (FBS)', category: 'Biochemistry', fasting: true, tatHours: 2 },
  { code: 'PPBS-01', nameEn: 'Postprandial Blood Sugar (PPBS)', category: 'Biochemistry', fasting: false, tatHours: 2 },
  { code: 'LIPID-01', nameEn: 'Lipid Profile (Cholesterol)', category: 'Biochemistry', fasting: true, tatHours: 8 },
  { code: 'LFT-01', nameEn: 'Liver Function Test (LFT)', category: 'Biochemistry', fasting: false, tatHours: 6 },
  { code: 'KFT-01', nameEn: 'Kidney Function Test (KFT / RFT)', category: 'Biochemistry', fasting: false, tatHours: 6 },
  { code: 'URINE-RE', nameEn: 'Urine Routine & Microscopic', category: 'Urine', fasting: false, tatHours: 2 },
  { code: 'URINE-ALB', nameEn: 'Urine Albumin for Pre-eclampsia', category: 'Urine', fasting: false, tatHours: 1 },
  { code: 'TB-CBNAAT', nameEn: 'Sputum CBNAAT / GeneXpert', category: 'Microbiology', fasting: false, tatHours: 12 },
  { code: 'TB-AFB', nameEn: 'Sputum AFB Smear Microscopy', category: 'Microbiology', fasting: false, tatHours: 4 },
  { code: 'HIV-TRIDOT', nameEn: 'HIV Rapid Antibody Screening', category: 'Serology', fasting: false, tatHours: 1 },
  { code: 'HBSAG-01', nameEn: 'HBsAg Hepatitis B Rapid Test', category: 'Serology', fasting: false, tatHours: 1 },
  { code: 'VDRL-01', nameEn: 'VDRL / RPR Syphilis Test', category: 'Serology', fasting: false, tatHours: 3 },
  { code: 'USG-OBS', nameEn: 'Obstetric Ultrasound (Anomaly Scan)', category: 'Radiology', fasting: false, tatHours: 24 },
  { code: 'XRAY-CHEST', nameEn: 'Digital Chest X-Ray PA View', category: 'Radiology', fasting: false, tatHours: 2 }
];

/**
 * Repository managing diagnostic test orders, empanelled labs, and tests catalog.
 */
const diagnosticRepository = {
  /**
   * Returns all diagnostic test orders.
   * @returns {Array<object>}
   */
  findAllOrders() {
    return [...ordersStore];
  },

  /**
   * Finds a diagnostic order by orderId or barcode (case-insensitive).
   * @param {string} idOrBarcode
   * @returns {object | null}
   */
  findOrderByIdOrBarcode(idOrBarcode) {
    if (!idOrBarcode) return null;
    const normalized = String(idOrBarcode).trim().toUpperCase();
    return (
      ordersStore.find(
        (o) => o.orderId.toUpperCase() === normalized || o.barcode.toUpperCase() === normalized
      ) || null
    );
  },

  /**
   * Creates a new diagnostic test order.
   * @param {object} order
   * @returns {object}
   */
  createOrder(order) {
    ordersStore.unshift(order);
    return order;
  },

  /**
   * Updates an existing diagnostic test order.
   * @param {string} idOrBarcode
   * @param {Partial<object>} updates
   * @returns {object | null}
   */
  updateOrder(idOrBarcode, updates) {
    const existing = this.findOrderByIdOrBarcode(idOrBarcode);
    if (!existing) return null;
    Object.assign(existing, updates);
    return existing;
  },

  /**
   * Returns all empanelled laboratories.
   * @returns {Array<object>}
   */
  findAllLabs() {
    return [...labsStore];
  },

  /**
   * Returns the master tests directory.
   * @returns {Array<object>}
   */
  findAllTests() {
    return [...testsCatalog];
  }
};

module.exports = diagnosticRepository;
