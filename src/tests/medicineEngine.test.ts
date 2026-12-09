import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { resetBrowserStorage } from './helpers/browserMocks';
import {
  ESSENTIAL_MEDICINES_CATALOG,
  NETWORK_FACILITIES,
  getDaysUntilExpiry,
  calculateStockStatus,
  MedicineEngineService,
} from '../services/medicineEngine';
import {
  STOCK_STATUS,
  MEDICINE_CATEGORIES,
  MEDICINE_DATABASE,
  FACILITIES,
  getStockStatus,
  getDaysRemaining,
  generateMockStock,
} from '../utils/medicineEngine';

function offsetIsoDate(daysOffset: number): string {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + daysOffset);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

describe('medicineEngine (services & utils)', () => {
  beforeEach(() => {
    resetBrowserStorage();
  });

  it('calculates stock status tiers accurately in services/medicineEngine', () => {
    const farFuture = offsetIsoDate(180);
    const soonExpiry = offsetIsoDate(10);

    assert.equal(calculateStockStatus(0, 200, farFuture), 'OUT_OF_STOCK');
    assert.equal(calculateStockStatus(-5, 200, farFuture), 'OUT_OF_STOCK');
    assert.equal(calculateStockStatus(250, 200, soonExpiry), 'EXPIRING_SOON');
    assert.equal(calculateStockStatus(50, 200, farFuture), 'CRITICAL'); // < 60 (30% of 200)
    assert.equal(calculateStockStatus(120, 200, farFuture), 'LOW'); // < 200
    assert.equal(calculateStockStatus(200, 200, farFuture), 'ADEQUATE');
    assert.equal(getDaysUntilExpiry('invalid'), 999);
  });

  it('calculates stock status and days remaining consistently in utils/medicineEngine', () => {
    const farFuture = offsetIsoDate(120);
    const soonExpiry = offsetIsoDate(15);
    const expired = offsetIsoDate(-3);

    assert.equal(getStockStatus(0, 100, farFuture).id, STOCK_STATUS.OUT_OF_STOCK.id);
    assert.equal(getStockStatus(50, 100, expired).id, STOCK_STATUS.OUT_OF_STOCK.id);
    assert.equal(getStockStatus(50, 100, soonExpiry).id, STOCK_STATUS.EXPIRING_SOON.id);
    assert.equal(getStockStatus(25, 100, farFuture).id, STOCK_STATUS.CRITICAL.id); // <= 25%
    assert.equal(getStockStatus(75, 100, farFuture).id, STOCK_STATUS.LOW.id); // <= 75%
    assert.equal(getStockStatus(76, 100, farFuture).id, STOCK_STATUS.ADEQUATE.id);

    assert.equal(getDaysRemaining(100, 0), 'Unknown');
    assert.equal(getDaysRemaining(2, 5), 'Less than 1 day');
    assert.equal(getDaysRemaining(5, 5), '1 day');
    assert.equal(getDaysRemaining(50, 5), '~10 days');
    assert.equal(getDaysRemaining(4000, 5), '> 1 year');

    assert.ok(Object.keys(MEDICINE_CATEGORIES).length >= 7);
    assert.ok(MEDICINE_DATABASE.length >= 17);
    assert.ok(FACILITIES.length >= 4);
    const mockStock = generateMockStock('FAC001');
    assert.equal(mockStock.length, MEDICINE_DATABASE.length);
  });

  it('initializes catalog, facilities, stock ledger, and supports stock updates & dispensing', () => {
    assert.ok(MedicineEngineService.getMedicinesCatalog().length >= 18);
    assert.equal(MedicineEngineService.getFacilities().length, NETWORK_FACILITIES.length);

    const stock = MedicineEngineService.getAllStock();
    assert.equal(stock.length, NETWORK_FACILITIES.length * ESSENTIAL_MEDICINES_CATALOG.length);

    const updated = MedicineEngineService.updateStockLevel(
      'FAC-01',
      'MED-011',
      320,
      'HW-AMX-999',
      offsetIsoDate(200)
    );
    assert.ok(updated);
    assert.equal(updated.currentStock, 320);
    assert.equal(updated.status, 'ADEQUATE');
    assert.equal(updated.batchNumber, 'HW-AMX-999');

    assert.equal(MedicineEngineService.updateStockLevel('FAC-999', 'MED-001', 10), null);

    const dispensed = MedicineEngineService.dispenseMedicine('FAC-01', 'MED-011', 350);
    assert.equal(dispensed, true);
    const afterDispense = MedicineEngineService.getAllStock().find(
      (i) => i.facilityId === 'FAC-01' && i.medicineId === 'MED-011'
    );
    assert.equal(afterDispense?.currentStock, 0);
    assert.equal(afterDispense?.status, 'OUT_OF_STOCK');

    assert.equal(MedicineEngineService.dispenseMedicine('FAC-999', 'MED-001', 10), false);
  });

  it('creates stock indents and manages patient restock notification subscriptions', () => {
    const initialIndents = MedicineEngineService.getIndents();
    assert.ok(initialIndents.length >= 1);

    const indent = MedicineEngineService.createIndent('FAC-01', 'URGENT', [
      { medicineId: 'MED-011', requestedQuantity: 400, reason: 'Zero stock at PHC' },
    ]);
    assert.equal(indent.facilityId, 'FAC-01');
    assert.equal(indent.urgency, 'URGENT');
    assert.equal(indent.status, 'SUBMITTED');
    assert.equal(indent.items.length, 1);
    assert.equal(indent.items[0].medicineName, 'Amoxicillin Capsules 500mg');
    assert.ok(indent.trackingNumber?.startsWith('HW-CARGO-'));

    assert.equal(MedicineEngineService.isSubscribed('9822001122', 'MED-011', 'FAC-01'), false);
    const subscribed = MedicineEngineService.subscribeStockNotification(
      '9822001122',
      'MED-011',
      'FAC-01'
    );
    assert.equal(subscribed, true);
    assert.equal(MedicineEngineService.isSubscribed('9822001122', 'MED-011', 'FAC-01'), true);
  });

  it('generates emergency indents for critical stockouts and replenishes stock upon delivery', () => {
    const emergencyIndent = MedicineEngineService.generateEmergencyIndentForFacility('FAC-01');
    assert.ok(emergencyIndent);
    assert.equal(emergencyIndent.facilityId, 'FAC-01');
    assert.equal(emergencyIndent.urgency, 'CRITICAL_EMERGENCY');
    assert.equal(emergencyIndent.status, 'SUBMITTED');
    assert.ok(emergencyIndent.items.length >= 1);

    const beforeQty =
      MedicineEngineService.getAllStock().find(
        (s) => s.facilityId === 'FAC-01' && s.medicineId === emergencyIndent.items[0].medicineId
      )?.currentStock ?? 0;

    const delivered = MedicineEngineService.markIndentDelivered(emergencyIndent.id);
    assert.ok(delivered);
    assert.equal(delivered.indent.status, 'DELIVERED');

    const afterQty =
      delivered.stock.find(
        (s) => s.facilityId === 'FAC-01' && s.medicineId === emergencyIndent.items[0].medicineId
      )?.currentStock ?? 0;
    assert.equal(afterQty, beforeQty + emergencyIndent.items[0].requestedQuantity);

    // Calling markIndentDelivered again is idempotent (no double-replenish)
    const secondCall = MedicineEngineService.markIndentDelivered(emergencyIndent.id);
    const afterSecondQty =
      secondCall?.stock.find(
        (s) => s.facilityId === 'FAC-01' && s.medicineId === emergencyIndent.items[0].medicineId
      )?.currentStock ?? 0;
    assert.equal(afterSecondQty, afterQty);

    assert.equal(MedicineEngineService.markIndentDelivered('IND-NONEXISTENT'), null);

    // FAC-03 starts with 1.8x buffer across all catalog items (no critical/out-of-stock)
    assert.equal(MedicineEngineService.generateEmergencyIndentForFacility('FAC-03'), null);
  });
});
