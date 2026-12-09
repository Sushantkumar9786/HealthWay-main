// Medicine Engine & Master Data Utility — Rural Healthcare Access Platform
// Zero unicode emojis: pure Lucide icon identifiers and HealthWay EDL data

import { STOCK_THRESHOLDS } from '../config/constants';
import { calculateStockStatus } from '../services/medicineEngine';

export interface StockStatusConfig {
  id: string;
  label: string;
  color: string;
  bgColor: string;
  iconName: 'CheckCircle2' | 'AlertTriangle' | 'AlertCircle' | 'XCircle' | 'Clock';
  description: string;
}

export const STOCK_STATUS: Record<string, StockStatusConfig> = {
  ADEQUATE: {
    id: 'ADEQUATE',
    label: 'In Stock',
    color: '#16A34A',
    bgColor: '#D1FAE5',
    iconName: 'CheckCircle2',
    description: 'Sufficient stock available'
  },
  LOW: {
    id: 'LOW',
    label: 'Low Stock',
    color: '#D97706',
    bgColor: '#FEF3C7',
    iconName: 'AlertTriangle',
    description: 'Stock running low — order soon'
  },
  CRITICAL: {
    id: 'CRITICAL',
    label: 'Critical',
    color: '#EA580C',
    bgColor: '#FFF7ED',
    iconName: 'AlertCircle',
    description: 'Very low stock — urgent reorder needed'
  },
  OUT_OF_STOCK: {
    id: 'OUT_OF_STOCK',
    label: 'Out of Stock',
    color: '#DC2626',
    bgColor: '#FEE2E2',
    iconName: 'XCircle',
    description: 'Not available — check alternate centers'
  },
  EXPIRING_SOON: {
    id: 'EXPIRING_SOON',
    label: 'Expiring Soon',
    color: '#7C3AED',
    bgColor: '#EDE9FE',
    iconName: 'Clock',
    description: 'Expires within 30 days'
  }
};

export interface MedicineCategoryConfig {
  label: string;
  color: string;
  iconName: string;
}

export const MEDICINE_CATEGORIES: Record<string, MedicineCategoryConfig> = {
  ESSENTIAL: { label: 'Essential Medicines', color: '#DC2626', iconName: 'Pill' },
  CHRONIC: { label: 'Chronic Disease', color: '#7C3AED', iconName: 'Activity' },
  MATERNAL: { label: 'Maternal & Child', color: '#BE185D', iconName: 'Baby' },
  ANTIBIOTIC: { label: 'Antibiotics', color: '#059669', iconName: 'ShieldAlert' },
  VACCINE: { label: 'Vaccines', color: '#2563EB', iconName: 'HeartPulse' },
  EMERGENCY: { label: 'Emergency', color: '#DC2626', iconName: 'AlertTriangle' },
  OTC: { label: 'Over The Counter', color: '#64748B', iconName: 'Hospital' }
};

/**
 * Determines the UI stock status configuration based on current vs minimum levels and expiry.
 * Delegates status evaluation to the core medicine engine service with utility thresholds
 * (<=25% critical, <=75% low, expired <=0 days -> OUT_OF_STOCK).
 *
 * @param current - Current unit quantity in stock.
 * @param minimum - Minimum stock buffer threshold.
 * @param expiry - Optional expiry date string.
 * @returns Display status configuration.
 */
export const getStockStatus = (current: number, minimum: number, expiry?: string): StockStatusConfig => {
  const tier = calculateStockStatus(current, minimum, expiry || '', {
    criticalPercent: STOCK_THRESHOLDS.UTILS_CRITICAL_PERCENT,
    lowPercent: STOCK_THRESHOLDS.UTILS_LOW_PERCENT,
    expiredAsOutOfStock: true,
  });
  return STOCK_STATUS[tier] || STOCK_STATUS.ADEQUATE;
};

/**
 * Calculates human-readable days of stock remaining based on daily consumption rate.
 *
 * @param current - Current unit quantity in stock.
 * @param dailyConsumption - Estimated daily consumption rate.
 * @returns Formatted remaining supply string.
 */
export const getDaysRemaining = (current: number, dailyConsumption: number): string => {
  if (!dailyConsumption || dailyConsumption === 0) return 'Unknown';
  const days = Math.floor(current / dailyConsumption);
  if (days === 0) return 'Less than 1 day';
  if (days === 1) return '1 day';
  if (days > 365) return '> 1 year';
  return `~${days} days`;
};

export interface MedicineItemModel {
  id: string;
  name: string;
  generic: string;
  category: string;
  unit: string;
  form: string;
  strength: string;
  minimumStock: number;
  useFor: string[];
  program: string | null;
}

// Master Medicine Database (17+ Essential Medicines)
export const MEDICINE_DATABASE: MedicineItemModel[] = [
  // Essential
  { id: 'MED001', name: 'Paracetamol 500mg', generic: 'Paracetamol', category: 'ESSENTIAL',
    unit: 'Tablets', form: 'Tablet', strength: '500mg', minimumStock: 500,
    useFor: ['Fever', 'Pain relief'], program: null },
  { id: 'MED002', name: 'Amoxicillin 250mg', generic: 'Amoxicillin', category: 'ANTIBIOTIC',
    unit: 'Capsules', form: 'Capsule', strength: '250mg', minimumStock: 200,
    useFor: ['Bacterial infections', 'Pneumonia'], program: null },
  { id: 'MED003', name: 'ORS Sachet', generic: 'Oral Rehydration Salts', category: 'ESSENTIAL',
    unit: 'Sachets', form: 'Sachet', strength: 'Standard', minimumStock: 300,
    useFor: ['Diarrhoea', 'Dehydration'], program: null },

  // Chronic Disease
  { id: 'MED004', name: 'Metformin 500mg', generic: 'Metformin', category: 'CHRONIC',
    unit: 'Tablets', form: 'Tablet', strength: '500mg', minimumStock: 300,
    useFor: ['Diabetes Type 2'], program: 'NCD' },
  { id: 'MED005', name: 'Amlodipine 5mg', generic: 'Amlodipine', category: 'CHRONIC',
    unit: 'Tablets', form: 'Tablet', strength: '5mg', minimumStock: 200,
    useFor: ['Hypertension', 'Chest pain'], program: 'NCD' },
  { id: 'MED006', name: 'Atenolol 50mg', generic: 'Atenolol', category: 'CHRONIC',
    unit: 'Tablets', form: 'Tablet', strength: '50mg', minimumStock: 150,
    useFor: ['Hypertension', 'Heart conditions'], program: 'NCD' },
  { id: 'MED007', name: 'Glibenclamide 5mg', generic: 'Glibenclamide', category: 'CHRONIC',
    unit: 'Tablets', form: 'Tablet', strength: '5mg', minimumStock: 200,
    useFor: ['Diabetes Type 2'], program: 'NCD' },
  { id: 'MED008', name: 'Atorvastatin 10mg', generic: 'Atorvastatin', category: 'CHRONIC',
    unit: 'Tablets', form: 'Tablet', strength: '10mg', minimumStock: 200,
    useFor: ['High cholesterol', 'Heart disease prevention'], program: 'NCD' },

  // Maternal & Child
  { id: 'MED009', name: 'Iron-Folic Acid', generic: 'Ferrous Sulphate + Folic Acid', category: 'MATERNAL',
    unit: 'Tablets', form: 'Tablet', strength: '60mg+500mcg', minimumStock: 500,
    useFor: ['Anaemia in pregnancy', 'Folic acid deficiency'], program: 'PMSMA' },
  { id: 'MED010', name: 'Calcium Carbonate', generic: 'Calcium Carbonate', category: 'MATERNAL',
    unit: 'Tablets', form: 'Tablet', strength: '500mg', minimumStock: 400,
    useFor: ['Pregnancy supplementation'], program: 'PMSMA' },
  { id: 'MED011', name: 'Oxytocin Injection', generic: 'Oxytocin', category: 'MATERNAL',
    unit: 'Ampoules', form: 'Injection', strength: '10 IU', minimumStock: 50,
    useFor: ['Labour induction', 'Postpartum haemorrhage'], program: 'JSSK' },
  { id: 'MED012', name: 'Magnesium Sulphate', generic: 'Magnesium Sulphate', category: 'EMERGENCY',
    unit: 'Ampoules', form: 'Injection', strength: '50%', minimumStock: 30,
    useFor: ['Eclampsia', 'Pre-eclampsia'], program: 'JSSK' },

  // TB
  { id: 'MED013', name: 'Rifampicin 450mg', generic: 'Rifampicin', category: 'ANTIBIOTIC',
    unit: 'Tablets', form: 'Tablet', strength: '450mg', minimumStock: 100,
    useFor: ['Tuberculosis treatment'], program: 'RNTCP' },
  { id: 'MED014', name: 'Isoniazid 300mg', generic: 'Isoniazid', category: 'ANTIBIOTIC',
    unit: 'Tablets', form: 'Tablet', strength: '300mg', minimumStock: 100,
    useFor: ['Tuberculosis treatment', 'TB prevention'], program: 'RNTCP' },

  // Vaccines
  { id: 'MED015', name: 'BCG Vaccine', generic: 'BCG', category: 'VACCINE',
    unit: 'Vials', form: 'Injection', strength: '20 doses/vial', minimumStock: 20,
    useFor: ['TB prevention (newborns)'], program: 'UIP' },
  { id: 'MED016', name: 'OPV Drops', generic: 'Oral Polio Vaccine', category: 'VACCINE',
    unit: 'Vials', form: 'Oral drops', strength: '10 doses/vial', minimumStock: 20,
    useFor: ['Polio prevention'], program: 'UIP' },
  { id: 'MED017', name: 'Hepatitis B Vaccine', generic: 'Hep B', category: 'VACCINE',
    unit: 'Vials', form: 'Injection', strength: '1ml/dose', minimumStock: 30,
    useFor: ['Hepatitis B prevention'], program: 'UIP' },
];

export interface MockFacilityStock {
  medicineId: string;
  facilityId: string;
  quantity: number;
  minimumStock: number;
  batchNumber: string;
  expiryDate: string;
  dailyConsumption: number;
  lastUpdated: string;
  status: StockStatusConfig;
  daysRemaining: string;
}

// Mock stock generator for facilities
export const generateMockStock = (facilityId: string): MockFacilityStock[] => {
  return MEDICINE_DATABASE.map(medicine => {
    const mockQuantities: Record<string, number> = {
      'MED001': 650, 'MED002': 80, 'MED003': 450, 'MED004': 120,
      'MED005': 45, 'MED006': 200, 'MED007': 30, 'MED008': 180,
      'MED009': 320, 'MED010': 0, 'MED011': 15, 'MED012': 8,
      'MED013': 90, 'MED014': 95, 'MED015': 5, 'MED016': 12, 'MED017': 25
    };

    const quantity = mockQuantities[medicine.id] ?? Math.floor(Math.random() * 500);
    const dailyConsumption = Math.max(1, Math.floor(medicine.minimumStock / 30));
    const expiryDate = new Date(Date.now() + (Math.random() * 365 + 30) * 24 * 60 * 60 * 1000).toISOString();

    return {
      medicineId: medicine.id,
      facilityId,
      quantity,
      minimumStock: medicine.minimumStock,
      batchNumber: `BATCH-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      expiryDate,
      dailyConsumption,
      lastUpdated: new Date().toISOString(),
      status: getStockStatus(quantity, medicine.minimumStock, expiryDate),
      daysRemaining: getDaysRemaining(quantity, dailyConsumption)
    };
  });
};

export const FACILITIES = [
  { id: 'FAC001', name: 'PHC Wagholi', type: 'PHC', distance: '0.5 km' },
  { id: 'FAC002', name: 'CHC Kharadi', type: 'CHC', distance: '4.2 km' },
  { id: 'FAC003', name: 'Central District Hospital', type: 'District Hospital', distance: '12 km' },
  { id: 'FAC004', name: 'PHC Lohegaon', type: 'PHC', distance: '6.8 km' }
];
