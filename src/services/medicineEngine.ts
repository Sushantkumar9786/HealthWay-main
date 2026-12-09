// Medicine Engine & Inventory Service — Rural Health Medicine Availability Tracking
// Fully complies with HealthWay Essential Drug List (EDL) and JSSK/PMSMA/NPCDCS programs

import {
  MEDICINE_STORAGE_KEYS,
  STOCK_FACILITY_TYPE_MULTIPLIERS,
  STOCK_THRESHOLDS,
} from '../config/constants';

export type StockStatusTier = 'ADEQUATE' | 'LOW' | 'CRITICAL' | 'OUT_OF_STOCK' | 'EXPIRING_SOON';

export type MedicineCategory =
  | 'ESSENTIAL'
  | 'MATERNAL_CHILD'
  | 'CHRONIC_NCD'
  | 'ANTIBIOTIC'
  | 'VACCINE'
  | 'EMERGENCY'
  | 'OTC';

export interface MedicineMaster {
  id: string;
  code: string;
  nameEn: string;
  genericName: string;
  category: MedicineCategory;
  form: 'Tablet' | 'Syrup' | 'Injection' | 'Sachet' | 'Drops' | 'Ointment';
  strength: string;
  program: 'NHM EDL' | 'PMSMA' | 'JSSK' | 'NPCDCS' | 'NTEP' | 'UIP';
  dosageGuidelineEn: string;
  standardPackUnit: string;
  minBufferThreshold: number;
  dailyConsumptionEstimate: number;
}

export interface FacilityStockItem {
  facilityId: string;
  facilityName: string;
  facilityType: 'Sub-Centre' | 'PHC' | 'Rural Hospital' | 'District Hospital';
  distanceKm: number;
  phone: string;
  dispensaryHoursEn: string;
  medicineId: string;
  batchNumber: string;
  manufacturingDate: string;
  expiryDate: string;
  currentStock: number;
  unit: string;
  lastUpdated: string;
  monthlyAllocation: number;
  status: StockStatusTier;
  daysOfSupplyRemaining: number;
  daysUntilExpiry: number;
}

export interface StockIndentRequest {
  id: string;
  indentNumber: string;
  facilityId: string;
  facilityName: string;
  dateCreated: string;
  urgency: 'ROUTINE' | 'URGENT' | 'CRITICAL_EMERGENCY';
  items: {
    medicineId: string;
    medicineName: string;
    currentStock: number;
    requestedQuantity: number;
    unit: string;
    reason: string;
  }[];
  status: 'SUBMITTED' | 'APPROVED' | 'DISPATCHED' | 'DELIVERED';
  warehouseDestination: string;
  dispatchedAt?: string;
  trackingNumber?: string;
}

// 18+ Essential Drug Master Catalog
export const ESSENTIAL_MEDICINES_CATALOG: MedicineMaster[] = [
  {
    id: 'MED-001',
    code: 'EDL-PCM-500',
    nameEn: 'Paracetamol Tablets 500mg',
    genericName: 'Paracetamol IP 500mg',
    category: 'ESSENTIAL',
    form: 'Tablet',
    strength: '500 mg',
    program: 'NHM EDL',
    dosageGuidelineEn: '1 tablet 3 times a day after food for fever or mild pain',
    standardPackUnit: 'Tablets',
    minBufferThreshold: 200,
    dailyConsumptionEstimate: 45
  },
  {
    id: 'MED-002',
    code: 'EDL-PCM-SYR',
    nameEn: 'Paracetamol Pediatric Suspension 120mg/5ml',
    genericName: 'Paracetamol Oral Suspension IP',
    category: 'MATERNAL_CHILD',
    form: 'Syrup',
    strength: '120 mg / 5 ml (60ml bottle)',
    program: 'JSSK',
    dosageGuidelineEn: '5 ml every 6 to 8 hours as per child age/weight for fever',
    standardPackUnit: 'Bottles',
    minBufferThreshold: 50,
    dailyConsumptionEstimate: 8
  },
  {
    id: 'MED-003',
    code: 'EDL-IFA-RED',
    nameEn: 'Iron & Folic Acid Tablets (Large Red)',
    genericName: 'Ferrous Sulfate 100mg + Folic Acid 0.5mg',
    category: 'MATERNAL_CHILD',
    form: 'Tablet',
    strength: '100 mg Fe + 500 mcg FA',
    program: 'PMSMA',
    dosageGuidelineEn: '1 tablet daily at night after meals throughout pregnancy & lactation',
    standardPackUnit: 'Tablets',
    minBufferThreshold: 300,
    dailyConsumptionEstimate: 35
  },
  {
    id: 'MED-004',
    code: 'EDL-CAL-500',
    nameEn: 'Calcium Carbonate with Vitamin D3 Tablets',
    genericName: 'Calcium Carbonate 500mg + Vit D3 250 IU',
    category: 'MATERNAL_CHILD',
    form: 'Tablet',
    strength: '500 mg Elemental Ca',
    program: 'PMSMA',
    dosageGuidelineEn: '1 tablet twice daily from 14 weeks of pregnancy onwards',
    standardPackUnit: 'Tablets',
    minBufferThreshold: 250,
    dailyConsumptionEstimate: 30
  },
  {
    id: 'MED-005',
    code: 'EDL-ORS-20G',
    nameEn: 'Oral Rehydration Salts (ORS) WHO Formula',
    genericName: 'Sodium Chloride + Potassium Chloride + Dextrose + Trisodium Citrate',
    category: 'ESSENTIAL',
    form: 'Sachet',
    strength: '21.8 gm for 1 Litre water',
    program: 'NHM EDL',
    dosageGuidelineEn: 'Dissolve entire packet in 1 litre boiled and cooled water. Sip frequently',
    standardPackUnit: 'Sachets',
    minBufferThreshold: 100,
    dailyConsumptionEstimate: 20
  },
  {
    id: 'MED-006',
    code: 'EDL-ZINC-20',
    nameEn: 'Zinc Sulfate Dispersible Tablets 20mg',
    genericName: 'Zinc Sulfate Monohydrate IP 20mg',
    category: 'MATERNAL_CHILD',
    form: 'Tablet',
    strength: '20 mg Dispersible',
    program: 'JSSK',
    dosageGuidelineEn: 'Dissolve in maternal milk or water. 1 tablet daily for 14 days in diarrhea',
    standardPackUnit: 'Tablets',
    minBufferThreshold: 120,
    dailyConsumptionEstimate: 15
  },
  {
    id: 'MED-007',
    code: 'EDL-MET-500',
    nameEn: 'Metformin Hydrochloride Tablets 500mg',
    genericName: 'Metformin Hydrochloride IP 500mg',
    category: 'CHRONIC_NCD',
    form: 'Tablet',
    strength: '500 mg',
    program: 'NPCDCS',
    dosageGuidelineEn: '1 tablet twice daily with breakfast and dinner for Type 2 Diabetes',
    standardPackUnit: 'Tablets',
    minBufferThreshold: 400,
    dailyConsumptionEstimate: 50
  },
  {
    id: 'MED-008',
    code: 'EDL-AML-005',
    nameEn: 'Amlodipine Besylate Tablets 5mg',
    genericName: 'Amlodipine Besylate IP 5mg',
    category: 'CHRONIC_NCD',
    form: 'Tablet',
    strength: '5 mg',
    program: 'NPCDCS',
    dosageGuidelineEn: '1 tablet once daily morning for hypertension management',
    standardPackUnit: 'Tablets',
    minBufferThreshold: 350,
    dailyConsumptionEstimate: 40
  },
  {
    id: 'MED-009',
    code: 'EDL-ENA-005',
    nameEn: 'Enalapril Maleate Tablets 5mg',
    genericName: 'Enalapril Maleate IP 5mg',
    category: 'CHRONIC_NCD',
    form: 'Tablet',
    strength: '5 mg',
    program: 'NPCDCS',
    dosageGuidelineEn: '1 tablet daily as directed by medical officer for hypertension or heart strain',
    standardPackUnit: 'Tablets',
    minBufferThreshold: 150,
    dailyConsumptionEstimate: 15
  },
  {
    id: 'MED-010',
    code: 'EDL-ATV-010',
    nameEn: 'Atorvastatin Tablets 10mg',
    genericName: 'Atorvastatin Calcium IP 10mg',
    category: 'CHRONIC_NCD',
    form: 'Tablet',
    strength: '10 mg',
    program: 'NPCDCS',
    dosageGuidelineEn: '1 tablet daily at bedtime for cholesterol and cardiovascular risk',
    standardPackUnit: 'Tablets',
    minBufferThreshold: 200,
    dailyConsumptionEstimate: 20
  },
  {
    id: 'MED-011',
    code: 'EDL-AMX-500',
    nameEn: 'Amoxicillin Capsules 500mg',
    genericName: 'Amoxicillin Trihydrate IP 500mg',
    category: 'ANTIBIOTIC',
    form: 'Tablet',
    strength: '500 mg',
    program: 'NHM EDL',
    dosageGuidelineEn: '1 capsule 3 times daily for 5 days as prescribed for bacterial infections',
    standardPackUnit: 'Capsules',
    minBufferThreshold: 200,
    dailyConsumptionEstimate: 25
  },
  {
    id: 'MED-012',
    code: 'EDL-AZI-500',
    nameEn: 'Azithromycin Tablets 500mg',
    genericName: 'Azithromycin Dihydrate IP 500mg',
    category: 'ANTIBIOTIC',
    form: 'Tablet',
    strength: '500 mg',
    program: 'NHM EDL',
    dosageGuidelineEn: '1 tablet once daily 1 hour before or 2 hours after meals for 3 to 5 days',
    standardPackUnit: 'Tablets',
    minBufferThreshold: 100,
    dailyConsumptionEstimate: 12
  },
  {
    id: 'MED-013',
    code: 'EDL-ALB-400',
    nameEn: 'Albendazole Chewable Tablets 400mg',
    genericName: 'Albendazole IP 400mg',
    category: 'ESSENTIAL',
    form: 'Tablet',
    strength: '400 mg Chewable',
    program: 'NHM EDL',
    dosageGuidelineEn: 'Chew 1 tablet single dose at bedtime for deworming',
    standardPackUnit: 'Tablets',
    minBufferThreshold: 150,
    dailyConsumptionEstimate: 18
  },
  {
    id: 'MED-014',
    code: 'EDL-TT-INJ',
    nameEn: 'Tetanus Toxoid (TT / Td) Vaccine 0.5ml',
    genericName: 'Tetanus and Diphtheria Toxoid for Adult and Pregnancy',
    category: 'VACCINE',
    form: 'Injection',
    strength: '0.5 ml Ampoule / Vial',
    program: 'UIP',
    dosageGuidelineEn: '0.5 ml IM in deltoid for pregnant mothers (2 doses) or wound prophylaxis',
    standardPackUnit: 'Vials',
    minBufferThreshold: 60,
    dailyConsumptionEstimate: 6
  },
  {
    id: 'MED-015',
    code: 'EDL-ADR-INJ',
    nameEn: 'Adrenaline Injection IP 1:1000 (1mg/ml)',
    genericName: 'Epinephrine Injection IP 1mg/ml',
    category: 'EMERGENCY',
    form: 'Injection',
    strength: '1 mg / 1 ml Ampoule',
    program: 'NHM EDL',
    dosageGuidelineEn: 'Emergency life support for anaphylaxis, severe bronchospasm, or cardiac resuscitation',
    standardPackUnit: 'Ampoules',
    minBufferThreshold: 20,
    dailyConsumptionEstimate: 1
  },
  {
    id: 'MED-016',
    code: 'EDL-D25-100',
    nameEn: 'Dextrose 25% Heavy IV Infusion 100ml',
    genericName: 'Dextrose Injection IP 25% w/v',
    category: 'EMERGENCY',
    form: 'Injection',
    strength: '25% w/v (100 ml)',
    program: 'NHM EDL',
    dosageGuidelineEn: 'Immediate IV administration for severe acute hypoglycemia or diabetic coma',
    standardPackUnit: 'Bottles',
    minBufferThreshold: 25,
    dailyConsumptionEstimate: 2
  },
  {
    id: 'MED-017',
    code: 'EDL-INS-REG',
    nameEn: 'Human Insulin Regular 40 IU/ml (10ml vial)',
    genericName: 'Human Insulin IP (rDNA origin) Short-acting',
    category: 'CHRONIC_NCD',
    form: 'Injection',
    strength: '40 IU/ml (10 ml vial)',
    program: 'NPCDCS',
    dosageGuidelineEn: 'Subcutaneous injection 30 minutes before meals under cold chain storage (2-8°C)',
    standardPackUnit: 'Vials',
    minBufferThreshold: 30,
    dailyConsumptionEstimate: 3
  },
  {
    id: 'MED-018',
    code: 'EDL-CIP-003',
    nameEn: 'Ciprofloxacin Eye/Ear Drops 0.3% w/v',
    genericName: 'Ciprofloxacin Ophthalmic Solution IP 0.3%',
    category: 'OTC',
    form: 'Drops',
    strength: '0.3% w/v (10 ml)',
    program: 'NHM EDL',
    dosageGuidelineEn: '1-2 drops in affected eye or ear 3-4 times daily for infections',
    standardPackUnit: 'Bottles',
    minBufferThreshold: 40,
    dailyConsumptionEstimate: 5
  }
];

export interface FacilityMetadata {
  id: string;
  nameEn: string;
  type: 'Sub-Centre' | 'PHC' | 'Rural Hospital' | 'District Hospital';
  distanceKm: number;
  phone: string;
  dispensaryHoursEn: string;
  addressEn: string;
}

export const NETWORK_FACILITIES: FacilityMetadata[] = [
  {
    id: 'FAC-01',
    nameEn: 'PHC Shirur',
    type: 'PHC',
    distanceKm: 2.3,
    phone: '02138-222340',
    dispensaryHoursEn: '08:30 AM – 01:30 PM & 04:00 PM – 06:00 PM',
    addressEn: 'Near Market Yard, Shirur - 412210'
  },
  {
    id: 'FAC-02',
    nameEn: 'Sub-Centre Vadgaon',
    type: 'Sub-Centre',
    distanceKm: 0.5,
    phone: '02138-289011',
    dispensaryHoursEn: '09:00 AM – 01:00 PM',
    addressEn: 'Community Centre Compound, Vadgaon Rasai, Shirur'
  },
  {
    id: 'FAC-03',
    nameEn: 'Rural Hospital Khed',
    type: 'Rural Hospital',
    distanceKm: 14.0,
    phone: '02135-244100',
    dispensaryHoursEn: '24 Hours Emergency Dispensary & OPD 09:00 AM - 02:00 PM',
    addressEn: 'Station Road, Khed - 410505'
  },
  {
    id: 'FAC-04',
    nameEn: 'Sub-Centre Takli',
    type: 'Sub-Centre',
    distanceKm: 5.1,
    phone: '02138-290401',
    dispensaryHoursEn: '09:00 AM – 01:00 PM',
    addressEn: 'Takli Road, Shirur Block'
  },
  {
    id: 'FAC-05',
    nameEn: 'CHC Wagholi',
    type: 'PHC',
    distanceKm: 9.5,
    phone: '020-27051200',
    dispensaryHoursEn: '08:00 AM – 02:00 PM & 24x7 Inpatient',
    addressEn: 'Main Road, Wagholi - 412207'
  },
  {
    id: 'FAC-06',
    nameEn: 'Central District Hospital',
    type: 'District Hospital',
    distanceKm: 28.0,
    phone: '020-25881400',
    dispensaryHoursEn: '24 Hours Central Drug Store & 6 Outpatient Counters',
    addressEn: 'Central Campus - 411027'
  }
];

/**
 * Optional parameterization for stock status calculation across service and UI utility callers.
 */
export interface StockStatusOptions {
  criticalPercent?: number;
  lowPercent?: number;
  expiredAsOutOfStock?: boolean;
}

/**
 * Calculates whole days remaining until a batch expiry date.
 * Supports both `YYYY-MM-DD` calendar strings and full ISO timestamps.
 *
 * @param expiryDateStr - Expiry date string.
 * @returns Days remaining until expiry (negative if already expired).
 */
export function getDaysUntilExpiry(expiryDateStr: string): number {
  if (!expiryDateStr) return 999;

  const dateOnlyMatch = /^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?$/.exec(expiryDateStr.trim());
  let expiry: Date;
  if (dateOnlyMatch) {
    const year = Number(dateOnlyMatch[1]);
    const month = Number(dateOnlyMatch[2]);
    const day = Number(dateOnlyMatch[3] || 28);
    if (!year || !month) return 999;
    expiry = new Date(year, month - 1, day);
  } else {
    expiry = new Date(expiryDateStr);
    if (Number.isNaN(expiry.getTime())) return 999;
  }

  const now = new Date();
  const diffTime = expiry.getTime() - now.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Evaluates the stock status tier from current stock quantity, minimum threshold, and expiry date.
 *
 * @param currentStock - Available unit count.
 * @param minThreshold - Minimum recommended buffer threshold.
 * @param expiryDateStr - Expiry date string.
 * @param options - Optional percentage cutoffs and expired-stock handling flags.
 * @returns Computed stock status tier.
 */
export function calculateStockStatus(
  currentStock: number,
  minThreshold: number,
  expiryDateStr: string,
  options?: StockStatusOptions
): StockStatusTier {
  if (currentStock <= 0) {
    return 'OUT_OF_STOCK';
  }
  if (expiryDateStr) {
    const daysToExpire = getDaysUntilExpiry(expiryDateStr);
    if (daysToExpire <= STOCK_THRESHOLDS.EXPIRING_SOON_DAYS && daysToExpire > 0) {
      return 'EXPIRING_SOON';
    }
    if (options?.expiredAsOutOfStock && daysToExpire <= 0) {
      return 'OUT_OF_STOCK';
    }
  }

  if (options?.criticalPercent !== undefined || options?.lowPercent !== undefined) {
    const denominator = minThreshold || STOCK_THRESHOLDS.DEFAULT_MIN_THRESHOLD;
    const percentage = (currentStock / denominator) * 100;
    const criticalPct =
      options.criticalPercent ?? STOCK_THRESHOLDS.CRITICAL_MIN_THRESHOLD_RATIO * 100;
    const lowPct = options.lowPercent ?? 100;

    if (percentage <= criticalPct) {
      return 'CRITICAL';
    }
    if (percentage <= lowPct) {
      return 'LOW';
    }
    return 'ADEQUATE';
  }

  if (currentStock < Math.floor(minThreshold * STOCK_THRESHOLDS.CRITICAL_MIN_THRESHOLD_RATIO)) {
    return 'CRITICAL';
  }
  if (currentStock < minThreshold) {
    return 'LOW';
  }
  return 'ADEQUATE';
}

/**
 * Generates initial facility-level stock records across the HealthWay facility network.
 *
 * @returns Seeded list of facility stock items.
 */
export function generateInitialStock(): FacilityStockItem[] {
  const stockList: FacilityStockItem[] = [];

  NETWORK_FACILITIES.forEach(fac => {
    ESSENTIAL_MEDICINES_CATALOG.forEach((med, medIdx) => {
      const multiplier = STOCK_FACILITY_TYPE_MULTIPLIERS[fac.type] ?? 1.0;

      const baseThreshold = Math.round(med.minBufferThreshold * multiplier);
      let initialQty = Math.round(baseThreshold * 1.3);

      const batchNum = `HW-${med.code.slice(4, 7)}-${100 + medIdx}`;
      let expYear = 2026;
      let expMonth = ((medIdx % 11) + 2).toString().padStart(2, '0');

      if (fac.id === 'FAC-01') {
        if (med.id === 'MED-011') initialQty = 0;
        else if (med.id === 'MED-005') initialQty = Math.round(baseThreshold * 0.4);
        else if (med.id === 'MED-004') {
          initialQty = 180;
          expYear = 2026;
          expMonth = '04';
        }
      } else if (fac.id === 'FAC-02') {
        if (med.id === 'MED-003') initialQty = 18;
        else if (med.id === 'MED-011') initialQty = 0;
      } else if (fac.id === 'FAC-03') {
        initialQty = Math.round(baseThreshold * 1.8);
      } else if (fac.id === 'FAC-04') {
        if (med.id === 'MED-001') initialQty = 12;
        if (med.id === 'MED-003') initialQty = 0;
      }

      const expiryDate = `${expYear}-${expMonth}-28`;
      const daysUntilExpiry = getDaysUntilExpiry(expiryDate);
      const status = calculateStockStatus(initialQty, baseThreshold, expiryDate);
      const dailyUsage = Math.max(1, Math.round(med.dailyConsumptionEstimate * multiplier));
      const daysOfSupplyRemaining = initialQty > 0 ? Math.floor(initialQty / dailyUsage) : 0;

      stockList.push({
        facilityId: fac.id,
        facilityName: fac.nameEn,
        facilityType: fac.type,
        distanceKm: fac.distanceKm,
        phone: fac.phone,
        dispensaryHoursEn: fac.dispensaryHoursEn,
        medicineId: med.id,
        batchNumber: batchNum,
        manufacturingDate: '2024-01-15',
        expiryDate,
        currentStock: initialQty,
        unit: med.standardPackUnit,
        lastUpdated: '10 mins ago',
        monthlyAllocation: baseThreshold * 2,
        status,
        daysOfSupplyRemaining,
        daysUntilExpiry
      });
    });
  });

  return stockList;
}

const STOCK_STORAGE_KEY = MEDICINE_STORAGE_KEYS.STOCK;
const INDENT_STORAGE_KEY = MEDICINE_STORAGE_KEYS.INDENT;
const NOTIFICATION_SUBS_KEY = MEDICINE_STORAGE_KEYS.NOTIFICATION_SUBS;

/**
 * Service managing facility medicine inventory, dispensing, emergency indents, and stock alerts.
 */
export const MedicineEngineService = {
  /**
   * Retrieves all facility stock records, seeding defaults on first load.
   */
  getAllStock(): FacilityStockItem[] {
    try {
      const stored = localStorage.getItem(STOCK_STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch {
      // ignore
    }
    const fresh = generateInitialStock();
    this.saveStock(fresh);
    return fresh;
  },

  /**
   * Persists the full facility stock list to localStorage.
   */
  saveStock(items: FacilityStockItem[]) {
    try {
      localStorage.setItem(STOCK_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  },

  /**
   * Returns the master Essential Drug List (EDL) catalog.
   */
  getMedicinesCatalog(): MedicineMaster[] {
    return ESSENTIAL_MEDICINES_CATALOG;
  },

  /**
   * Returns metadata for all registered network health facilities.
   */
  getFacilities(): FacilityMetadata[] {
    return NETWORK_FACILITIES;
  },

  /**
   * Updates stock quantity, batch number, and expiry date for a facility-medicine pair.
   */
  updateStockLevel(
    facilityId: string,
    medicineId: string,
    newQuantity: number,
    batchNumber?: string,
    expiryDate?: string
  ): FacilityStockItem | null {
    const all = this.getAllStock();
    const index = all.findIndex(item => item.facilityId === facilityId && item.medicineId === medicineId);
    if (index === -1) return null;

    const med = ESSENTIAL_MEDICINES_CATALOG.find(m => m.id === medicineId);
    const minThreshold = med ? med.minBufferThreshold : STOCK_THRESHOLDS.DEFAULT_MIN_THRESHOLD;
    const finalExpiry = expiryDate || all[index].expiryDate;
    const finalBatch = batchNumber || all[index].batchNumber;

    const daysUntilExp = getDaysUntilExpiry(finalExpiry);
    const status = calculateStockStatus(newQuantity, minThreshold, finalExpiry);
    const dailyUsage = Math.max(1, med?.dailyConsumptionEstimate || 10);
    const daysOfSupply = newQuantity > 0 ? Math.floor(newQuantity / dailyUsage) : 0;

    all[index] = {
      ...all[index],
      currentStock: Math.max(0, newQuantity),
      batchNumber: finalBatch,
      expiryDate: finalExpiry,
      status,
      daysUntilExpiry: daysUntilExp,
      daysOfSupplyRemaining: daysOfSupply,
      lastUpdated: 'Just now'
    };

    this.saveStock(all);
    return all[index];
  },

  /**
   * Deducts dispensed medicine units from a facility's stock balance.
   */
  dispenseMedicine(facilityId: string, medicineId: string, quantityToDeduct: number): boolean {
    const all = this.getAllStock();
    const item = all.find(i => i.facilityId === facilityId && i.medicineId === medicineId);
    if (!item) return false;
    const updatedQty = Math.max(0, item.currentStock - quantityToDeduct);
    this.updateStockLevel(facilityId, medicineId, updatedQty);
    return true;
  },

  /**
   * Retrieves all persisted warehouse replenishment indents.
   */
  getIndents(): StockIndentRequest[] {
    try {
      const stored = localStorage.getItem(INDENT_STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch {
      // ignore
    }
    const sampleIndents: StockIndentRequest[] = [
      {
        id: 'IND-901',
        indentNumber: 'IND-2024-HW-0811',
        facilityId: 'FAC-01',
        facilityName: 'PHC Shirur',
        dateCreated: '2024-06-18 09:30 AM',
        urgency: 'CRITICAL_EMERGENCY',
        items: [
          {
            medicineId: 'MED-011',
            medicineName: 'Amoxicillin Capsules 500mg',
            currentStock: 0,
            requestedQuantity: 500,
            unit: 'Capsules',
            reason: 'Zero stock available. High pediatric and respiratory OPD influx.'
          },
          {
            medicineId: 'MED-005',
            medicineName: 'Oral Rehydration Salts (ORS)',
            currentStock: 18,
            requestedQuantity: 300,
            unit: 'Sachets',
            reason: 'Monsoon acute gastroenteritis buffer required.'
          }
        ],
        status: 'SUBMITTED',
        warehouseDestination: 'Central Medical Store (Regional Hub)'
      }
    ];
    localStorage.setItem(INDENT_STORAGE_KEY, JSON.stringify(sampleIndents));
    return sampleIndents;
  },

  /**
   * Persists replenishment indents to localStorage.
   */
  saveIndents(indents: StockIndentRequest[]): void {
    try {
      localStorage.setItem(INDENT_STORAGE_KEY, JSON.stringify(indents));
    } catch {
      // ignore
    }
  },

  /**
   * Creates and persists a new stock replenishment indent request.
   */
  createIndent(
    facilityId: string,
    urgency: 'ROUTINE' | 'URGENT' | 'CRITICAL_EMERGENCY',
    items: { medicineId: string; requestedQuantity: number; reason: string }[]
  ): StockIndentRequest {
    const indents = this.getIndents();
    const fac = NETWORK_FACILITIES.find(f => f.id === facilityId);
    const allStock = this.getAllStock();

    const formattedItems = items.map(req => {
      const med = ESSENTIAL_MEDICINES_CATALOG.find(m => m.id === req.medicineId);
      const stock = allStock.find(s => s.facilityId === facilityId && s.medicineId === req.medicineId);
      return {
        medicineId: req.medicineId,
        medicineName: med?.nameEn || 'Medicine',
        currentStock: stock ? stock.currentStock : 0,
        requestedQuantity: req.requestedQuantity,
        unit: med?.standardPackUnit || 'Units',
        reason: req.reason
      };
    });

    const newIndent: StockIndentRequest = {
      id: `IND-${Date.now().toString().slice(-4)}`,
      indentNumber: `IND-2024-HW-${Math.floor(1000 + Math.random() * 9000)}`,
      facilityId,
      facilityName: fac?.nameEn || 'Health Facility',
      dateCreated: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' }),
      urgency,
      items: formattedItems,
      status: 'SUBMITTED',
      warehouseDestination: 'Central Medical Store (Regional Hub)',
      trackingNumber: `HW-CARGO-${Math.floor(10000 + Math.random() * 90000)}`
    };

    indents.unshift(newIndent);
    this.saveIndents(indents);
    return newIndent;
  },

  /**
   * Generates a critical emergency indent for all CRITICAL or OUT_OF_STOCK medicines at a facility.
   *
   * @param facilityId - Target facility identifier.
   * @returns Created emergency indent, or null if no critical stockouts exist.
   */
  generateEmergencyIndentForFacility(facilityId: string): StockIndentRequest | null {
    const allStock = this.getAllStock();
    const facCritical = allStock.filter(
      s => s.facilityId === facilityId && (s.status === 'CRITICAL' || s.status === 'OUT_OF_STOCK')
    );
    if (facCritical.length === 0) {
      return null;
    }

    const itemsToOrder = facCritical.map(item => {
      const med = ESSENTIAL_MEDICINES_CATALOG.find(m => m.id === item.medicineId);
      const targetBuffer =
        (med?.minBufferThreshold || STOCK_THRESHOLDS.DEFAULT_MIN_THRESHOLD) *
        STOCK_THRESHOLDS.EMERGENCY_INDENT_BUFFER_MULTIPLIER;
      return {
        medicineId: item.medicineId,
        requestedQuantity: targetBuffer,
        reason:
          item.status === 'OUT_OF_STOCK'
            ? 'Zero stock emergency'
            : 'Buffer stock below critical threshold'
      };
    });

    return this.createIndent(facilityId, 'CRITICAL_EMERGENCY', itemsToOrder);
  },

  /**
   * Marks a replenishment indent as delivered and replenishes facility stock quantities.
   *
   * @param indentId - Identifier of the indent to confirm as delivered.
   * @returns Updated indent, indents list, and stock list, or null if indent not found.
   */
  markIndentDelivered(
    indentId: string
  ): { indent: StockIndentRequest; indents: StockIndentRequest[]; stock: FacilityStockItem[] } | null {
    const allIndents = this.getIndents();
    const ind = allIndents.find(i => i.id === indentId);
    if (!ind) return null;

    if (ind.status !== 'DELIVERED') {
      ind.status = 'DELIVERED';
      ind.items.forEach(req => {
        const allStock = this.getAllStock();
        const current = allStock.find(
          s => s.facilityId === ind.facilityId && s.medicineId === req.medicineId
        );
        const newStockVal = (current ? current.currentStock : 0) + req.requestedQuantity;
        this.updateStockLevel(ind.facilityId, req.medicineId, newStockVal);
      });
      this.saveIndents(allIndents);
    }

    return {
      indent: ind,
      indents: this.getIndents(),
      stock: this.getAllStock()
    };
  },

  /**
   * Subscribes a patient phone number to restock alerts for a medicine at a facility.
   */
  subscribeStockNotification(patientPhone: string, medicineId: string, facilityId: string): boolean {
    try {
      const subs = JSON.parse(localStorage.getItem(NOTIFICATION_SUBS_KEY) || '[]');
      subs.push({
        phone: patientPhone,
        medicineId,
        facilityId,
        dateSubscribed: new Date().toISOString()
      });
      localStorage.setItem(NOTIFICATION_SUBS_KEY, JSON.stringify(subs));
      return true;
    } catch {
      return false;
    }
  },

  /**
   * Checks whether a notification subscription exists for a medicine and facility.
   */
  isSubscribed(_patientPhone: string, medicineId: string, facilityId: string): boolean {
    try {
      const subs = JSON.parse(localStorage.getItem(NOTIFICATION_SUBS_KEY) || '[]');
      return subs.some((s: any) => s.medicineId === medicineId && s.facilityId === facilityId);
    } catch {
      return false;
    }
  }
};
