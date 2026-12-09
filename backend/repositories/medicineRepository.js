/**
 * Medicine & Inventory Repository - Pure Data Access & Seed Store
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const medicinesStore = [
  {
    medicineId: 'MED-001',
    nameEn: 'Paracetamol 500mg',
    genericName: 'Paracetamol',
    category: 'ESSENTIAL',
    form: 'Tablet',
    strength: '500 mg',
    unit: 'Tablets',
    program: 'EDL',
    dosageGuidelineEn: '1 tablet every 6-8 hours as needed for fever/pain (max 4g/day)',
    coldChain: false,
    minimumStockDefault: 500
  },
  {
    medicineId: 'MED-002',
    nameEn: 'Amoxicillin 500mg',
    genericName: 'Amoxicillin',
    category: 'ANTIBIOTIC',
    form: 'Capsule',
    strength: '500 mg',
    unit: 'Capsules',
    program: 'EDL',
    dosageGuidelineEn: '1 capsule 3 times daily after food for 5-7 days',
    coldChain: false,
    minimumStockDefault: 300
  },
  {
    medicineId: 'MED-003',
    nameEn: 'Metformin 500mg',
    genericName: 'Metformin Hydrochloride',
    category: 'CHRONIC',
    form: 'Tablet',
    strength: '500 mg',
    unit: 'Tablets',
    program: 'NCD',
    dosageGuidelineEn: '1 tablet twice daily with meals for Type 2 Diabetes',
    coldChain: false,
    minimumStockDefault: 400
  },
  {
    medicineId: 'MED-004',
    nameEn: 'Amlodipine 5mg',
    genericName: 'Amlodipine Besylate',
    category: 'CHRONIC',
    form: 'Tablet',
    strength: '5 mg',
    unit: 'Tablets',
    program: 'NCD',
    dosageGuidelineEn: '1 tablet once daily morning for Hypertension',
    coldChain: false,
    minimumStockDefault: 350
  },
  {
    medicineId: 'MED-005',
    nameEn: 'Iron & Folic Acid (IFA) Tablets',
    genericName: 'Ferrous Sulphate + Folic Acid',
    category: 'MATERNAL',
    form: 'Tablet',
    strength: '100mg Iron + 0.5mg Folic Acid',
    unit: 'Tablets',
    program: 'PMSMA',
    dosageGuidelineEn: '1 tablet daily after meal during pregnancy and lactation',
    coldChain: false,
    minimumStockDefault: 800
  },
  {
    medicineId: 'MED-006',
    nameEn: 'Oral Rehydration Salts (ORS) Sachet',
    genericName: 'WHO Oral Rehydration Salts formula',
    category: 'ESSENTIAL',
    form: 'Sachet',
    strength: '20.5 g sachet for 1L water',
    unit: 'Sachets',
    program: 'EDL',
    dosageGuidelineEn: 'Dissolve entire sachet in 1 litre clean boiled water',
    coldChain: false,
    minimumStockDefault: 250
  },
  {
    medicineId: 'MED-007',
    nameEn: 'Albendazole 400mg',
    genericName: 'Albendazole',
    category: 'ESSENTIAL',
    form: 'Tablet',
    strength: '400 mg Chewable',
    unit: 'Tablets',
    program: 'EDL',
    dosageGuidelineEn: 'Single chewable dose for deworming prophylaxis',
    coldChain: false,
    minimumStockDefault: 200
  },
  {
    medicineId: 'MED-008',
    nameEn: 'Azithromycin 500mg',
    genericName: 'Azithromycin Dihydrate',
    category: 'ANTIBIOTIC',
    form: 'Tablet',
    strength: '500 mg',
    unit: 'Tablets',
    program: 'EDL',
    dosageGuidelineEn: '1 tablet once daily 1 hour before or 2 hours after meals for 3-5 days',
    coldChain: false,
    minimumStockDefault: 150
  },
  {
    medicineId: 'MED-009',
    nameEn: 'Cetirizine 10mg',
    genericName: 'Cetirizine Hydrochloride',
    category: 'OTC',
    form: 'Tablet',
    strength: '10 mg',
    unit: 'Tablets',
    program: 'EDL',
    dosageGuidelineEn: '1 tablet at bedtime for allergic rhinitis/urticaria',
    coldChain: false,
    minimumStockDefault: 300
  },
  {
    medicineId: 'MED-010',
    nameEn: 'Ciprofloxacin 500mg',
    genericName: 'Ciprofloxacin Hydrochloride',
    category: 'ANTIBIOTIC',
    form: 'Tablet',
    strength: '500 mg',
    unit: 'Tablets',
    program: 'EDL',
    dosageGuidelineEn: '1 tablet twice daily for acute bacterial infections',
    coldChain: false,
    minimumStockDefault: 200
  },
  {
    medicineId: 'MED-011',
    nameEn: 'Enalapril 5mg',
    genericName: 'Enalapril Maleate',
    category: 'CHRONIC',
    form: 'Tablet',
    strength: '5 mg',
    unit: 'Tablets',
    program: 'NCD',
    dosageGuidelineEn: '1 tablet daily for hypertension or heart failure',
    coldChain: false,
    minimumStockDefault: 200
  },
  {
    medicineId: 'MED-012',
    nameEn: 'Regular Insulin 40 IU/ml',
    genericName: 'Recombinant Human Insulin',
    category: 'EMERGENCY',
    form: 'Injection',
    strength: '40 IU/ml (10ml vial)',
    unit: 'Vials',
    program: 'NCD',
    dosageGuidelineEn: 'Subcutaneous injection as directed by medical officer; keep refrigerated',
    coldChain: true,
    minimumStockDefault: 30
  },
  {
    medicineId: 'MED-013',
    nameEn: 'Salbutamol Inhaler (100mcg)',
    genericName: 'Salbutamol Sulphate Metered Dose Inhaler',
    category: 'EMERGENCY',
    form: 'Drops',
    strength: '100 mcg per actuation (200 doses)',
    unit: 'Inhalers',
    program: 'EDL',
    dosageGuidelineEn: '1-2 puffs as required for acute bronchospasm / asthma relief',
    coldChain: false,
    minimumStockDefault: 50
  },
  {
    medicineId: 'MED-014',
    nameEn: 'Oxytocin 10 IU Injection',
    genericName: 'Oxytocin Injection IP',
    category: 'MATERNAL',
    form: 'Injection',
    strength: '10 IU / 1ml ampoule',
    unit: 'Ampoules',
    program: 'JSSK',
    dosageGuidelineEn: 'Active management of third stage of labor and postpartum hemorrhage prevention',
    coldChain: true,
    minimumStockDefault: 60
  },
  {
    medicineId: 'MED-015',
    nameEn: 'Magnesium Sulphate 50% Injection',
    genericName: 'Magnesium Sulphate Injection USP',
    category: 'EMERGENCY',
    form: 'Injection',
    strength: '50% w/v (2ml / 1g)',
    unit: 'Ampoules',
    program: 'PMSMA',
    dosageGuidelineEn: 'Loading dose for eclampsia / severe pre-eclampsia prevention in labor',
    coldChain: false,
    minimumStockDefault: 40
  },
  {
    medicineId: 'MED-016',
    nameEn: 'Zinc Sulphate 20mg Dispersible',
    genericName: 'Zinc Sulphate Monohydrate',
    category: 'ESSENTIAL',
    form: 'Tablet',
    strength: '20 mg',
    unit: 'Tablets',
    program: 'EDL',
    dosageGuidelineEn: '1 dispersible tablet daily for 14 days alongside ORS for pediatric diarrhea',
    coldChain: false,
    minimumStockDefault: 400
  },
  {
    medicineId: 'MED-017',
    nameEn: 'Tetanus & Adult Diphtheria (Td) Vaccine',
    genericName: 'Tetanus Toxoid and Diphtheria Toxoid Adsorbed',
    category: 'VACCINE',
    form: 'Injection',
    strength: '0.5 ml dose',
    unit: 'Vials',
    program: 'UIP',
    dosageGuidelineEn: '0.5ml intramuscularly for pregnant women and injury prophylaxis',
    coldChain: true,
    minimumStockDefault: 80
  },
  {
    medicineId: 'MED-018',
    nameEn: 'Pantoprazole 40mg',
    genericName: 'Pantoprazole Sodium',
    category: 'ESSENTIAL',
    form: 'Tablet',
    strength: '40 mg',
    unit: 'Tablets',
    program: 'EDL',
    dosageGuidelineEn: '1 tablet once daily morning 30 minutes before breakfast for GERD/gastritis',
    coldChain: false,
    minimumStockDefault: 350
  }
];

const stockStore = [
  {
    stockId: 'STK-WAG-001',
    facilityId: 'FAC001',
    facilityName: 'PHC Wagholi',
    facilityType: 'PHC',
    medicineId: 'MED-001',
    quantity: 1450,
    minimumStock: 500,
    batchNumber: 'PCM-2024-B1',
    expiryDate: '2026-11-30',
    status: 'ADEQUATE',
    daysOfSupply: 48
  },
  {
    stockId: 'STK-WAG-002',
    facilityId: 'FAC001',
    facilityName: 'PHC Wagholi',
    facilityType: 'PHC',
    medicineId: 'MED-005',
    quantity: 2100,
    minimumStock: 800,
    batchNumber: 'IFA-2024-M4',
    expiryDate: '2026-08-31',
    status: 'ADEQUATE',
    daysOfSupply: 62
  },
  {
    stockId: 'STK-WAG-003',
    facilityId: 'FAC001',
    facilityName: 'PHC Wagholi',
    facilityType: 'PHC',
    medicineId: 'MED-014',
    quantity: 85,
    minimumStock: 60,
    batchNumber: 'OXY-24-991',
    expiryDate: '2025-12-31',
    status: 'ADEQUATE',
    daysOfSupply: 35
  },
  {
    stockId: 'STK-KHA-001',
    facilityId: 'FAC002',
    facilityName: 'CHC Kharadi',
    facilityType: 'CHC',
    medicineId: 'MED-003',
    quantity: 45,
    minimumStock: 400,
    batchNumber: 'MET-24-002',
    expiryDate: '2025-06-30',
    status: 'CRITICAL',
    daysOfSupply: 3
  },
  {
    stockId: 'STK-KHA-002',
    facilityId: 'FAC002',
    facilityName: 'CHC Kharadi',
    facilityType: 'CHC',
    medicineId: 'MED-012',
    quantity: 0,
    minimumStock: 30,
    batchNumber: 'INS-23-401',
    expiryDate: '2024-12-31',
    status: 'OUT_OF_STOCK',
    daysOfSupply: 0
  },
  {
    stockId: 'STK-LOH-001',
    facilityId: 'FAC003',
    facilityName: 'PHC Lohegaon',
    facilityType: 'PHC',
    medicineId: 'MED-006',
    quantity: 180,
    minimumStock: 250,
    batchNumber: 'ORS-24-81',
    expiryDate: '2026-03-31',
    status: 'LOW',
    daysOfSupply: 9
  },
  {
    stockId: 'STK-SHI-001',
    facilityId: 'FAC004',
    facilityName: 'PHC Shirur',
    facilityType: 'PHC',
    medicineId: 'MED-004',
    quantity: 620,
    minimumStock: 350,
    batchNumber: 'AML-24-118',
    expiryDate: '2026-09-30',
    status: 'ADEQUATE',
    daysOfSupply: 52
  }
];

const indentsStore = [];
const alertSubscriptionsStore = [];

/**
 * Repository managing the Essential Drugs List (EDL), facility stock ledger, indents, and SMS subscriptions.
 */
const medicineRepository = {
  /**
   * Returns all catalog medicines.
   * @returns {Array<object>}
   */
  findAllMedicines() {
    return [...medicinesStore];
  },

  /**
   * Finds a medicine by ID (case-insensitive).
   * @param {string} medicineId
   * @returns {object | null}
   */
  findMedicineById(medicineId) {
    if (!medicineId) return null;
    const target = String(medicineId).trim().toLowerCase();
    return medicinesStore.find((m) => m.medicineId.toLowerCase() === target) || null;
  },

  /**
   * Returns all facility stock ledger entries.
   * @returns {Array<object>}
   */
  findAllStock() {
    return [...stockStore];
  },

  /**
   * Finds stock entries optionally filtered by facilityId.
   * @param {string} [facilityId]
   * @returns {Array<object>}
   */
  findStockByFacility(facilityId) {
    if (!facilityId || facilityId === 'ALL') return [...stockStore];
    const target = String(facilityId).trim().toLowerCase();
    return stockStore.filter((s) => s.facilityId.toLowerCase() === target);
  },

  /**
   * Upserts a facility stock entry by facilityId + medicineId.
   * @param {string} facilityId
   * @param {string} medicineId
   * @param {object} payload
   * @returns {object}
   */
  upsertStock(facilityId, medicineId, payload) {
    const cleanFac = facilityId.trim().toLowerCase();
    const cleanMed = medicineId.trim().toLowerCase();
    const existingIdx = stockStore.findIndex(
      (s) =>
        s.facilityId.toLowerCase() === cleanFac &&
        s.medicineId.toLowerCase() === cleanMed
    );

    if (existingIdx >= 0) {
      stockStore[existingIdx] = { ...stockStore[existingIdx], ...payload };
      return stockStore[existingIdx];
    }

    stockStore.push(payload);
    return payload;
  },

  /**
   * Finds an existing stock entry for a facility and medicine.
   * @param {string} facilityId
   * @param {string} medicineId
   * @returns {object | null}
   */
  findStockItem(facilityId, medicineId) {
    const cleanFac = String(facilityId || '').trim().toLowerCase();
    const cleanMed = String(medicineId || '').trim().toLowerCase();
    return (
      stockStore.find(
        (s) =>
          s.facilityId.toLowerCase() === cleanFac &&
          s.medicineId.toLowerCase() === cleanMed
      ) || null
    );
  },

  /**
   * Stores a new supply chain indent requisition.
   * @param {object} indent
   * @returns {object}
   */
  createIndent(indent) {
    indentsStore.push(indent);
    return indent;
  },

  /**
   * Returns all submitted indents.
   * @returns {Array<object>}
   */
  findAllIndents() {
    return [...indentsStore];
  },

  /**
   * Stores a patient SMS stock restock alert subscription.
   * @param {object} subscription
   * @returns {object}
   */
  createSubscription(subscription) {
    alertSubscriptionsStore.push(subscription);
    return subscription;
  },

  /**
   * Finds active SMS alert subscriptions matching medicineId and optionally facilityId.
   * @param {string} medicineId
   * @param {string} [facilityId]
   * @returns {Array<object>}
   */
  findSubscriptions(medicineId, facilityId) {
    const med = String(medicineId || '').trim().toLowerCase();
    const fac = facilityId ? String(facilityId).trim().toLowerCase() : null;
    return alertSubscriptionsStore.filter((sub) => {
      const medMatch = sub.medicineId.toLowerCase() === med;
      const facMatch = !fac || sub.facilityId === 'ALL' || sub.facilityId.toLowerCase() === fac;
      return medMatch && facMatch;
    });
  }
};

module.exports = medicineRepository;
