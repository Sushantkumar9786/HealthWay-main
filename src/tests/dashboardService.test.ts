import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import {
  FACILITY_TYPES,
  PERFORMANCE_GRADES,
  MOCK_DISTRICT_DATA,
  getPerformanceGrade,
  calculateFacilityScore,
  enrichDistrictData,
  fetchDistrictData,
  fetchFacilityMetrics,
  dispatchFacilityAction,
  type Facility,
} from '../services/dashboardService';

function buildFacility(overrides: Partial<Facility> = {}): Facility {
  return {
    id: 'FAC-TEST',
    name: 'PHC Test Center',
    type: 'PHC',
    block: 'Central',
    inCharge: 'Dr. Test',
    inChargeRole: 'Medical Officer',
    phone: '020-00000000',
    coordinates: { lat: 18.5, lng: 73.9 },
    staffTotal: 10,
    staffPresent: 10,
    metrics: {
      consultationsToday: 50,
      consultationsTarget: 50,
      consultationsMonth: 1200,
      referralsSent: 10,
      referralsCompleted: 10,
      medicinesOutOfStock: 0,
      highRiskPatients: 20,
      overdueFollowUps: 0,
      deliveries: 4,
      vaccinationsToday: 15,
      tbPatientsActive: 5,
      tbCompliance: 100,
    },
    performance: { trend: '+2', lastMonth: 90 },
    alerts: [],
    lastDataSync: new Date().toISOString(),
    ...overrides,
  };
}

describe('dashboardService', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    globalThis.fetch = originalFetch;
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('maps performance scores to grades A-F at exact boundaries', () => {
    assert.equal(Object.keys(FACILITY_TYPES).length, 5);
    assert.equal(Object.keys(PERFORMANCE_GRADES).length, 5);

    assert.equal(getPerformanceGrade(100).grade, 'A');
    assert.equal(getPerformanceGrade(85).grade, 'A');
    assert.equal(getPerformanceGrade(84).grade, 'B');
    assert.equal(getPerformanceGrade(70).grade, 'B');
    assert.equal(getPerformanceGrade(69).grade, 'C');
    assert.equal(getPerformanceGrade(55).grade, 'C');
    assert.equal(getPerformanceGrade(54).grade, 'D');
    assert.equal(getPerformanceGrade(40).grade, 'D');
    assert.equal(getPerformanceGrade(39).grade, 'F');
    assert.equal(getPerformanceGrade(0).grade, 'F');
  });

  it('calculates facility score safely across optimal, degraded, and zero-denominator inputs', () => {
    const perfect = buildFacility();
    assert.equal(calculateFacilityScore(perfect), 100);

    const zeroDenominators = buildFacility({
      staffTotal: 0,
      staffPresent: 0,
      metrics: {
        consultationsToday: 0,
        consultationsTarget: 0,
        consultationsMonth: 0,
        referralsSent: 0,
        referralsCompleted: 0,
        medicinesOutOfStock: 0,
        highRiskPatients: 0,
        overdueFollowUps: 0,
        deliveries: 0,
        vaccinationsToday: 0,
        tbPatientsActive: 0,
        tbCompliance: 100,
      },
    });
    const zeroScore = calculateFacilityScore(zeroDenominators);
    assert.ok(Number.isFinite(zeroScore) && zeroScore >= 0 && zeroScore <= 100);

    const poor = buildFacility({
      staffTotal: 10,
      staffPresent: 1,
      metrics: {
        consultationsToday: 2,
        consultationsTarget: 100,
        consultationsMonth: 40,
        referralsSent: 10,
        referralsCompleted: 0,
        medicinesOutOfStock: 12,
        highRiskPatients: 10,
        overdueFollowUps: 10,
        deliveries: 0,
        vaccinationsToday: 0,
        tbPatientsActive: 5,
        tbCompliance: 10,
      },
    });
    const poorScore = calculateFacilityScore(poor);
    assert.ok(poorScore < 20);
  });

  it('enriches district facilities with calculatedScore and grade', () => {
    const enriched = enrichDistrictData(MOCK_DISTRICT_DATA);
    assert.equal(enriched.facilities.length, MOCK_DISTRICT_DATA.facilities.length);
    for (const fac of enriched.facilities) {
      assert.equal(typeof fac.calculatedScore, 'number');
      assert.ok(fac.grade && ['A', 'B', 'C', 'D', 'F'].includes(fac.grade.grade));
    }
  });

  it('falls back to mock data when backend fetch fails and uses live data when available', async () => {
    globalThis.fetch = (async () => {
      throw new Error('Network offline');
    }) as typeof fetch;

    const fallbackDistrict = await fetchDistrictData();
    assert.equal(fallbackDistrict.facilities.length, MOCK_DISTRICT_DATA.facilities.length);
    assert.ok(fallbackDistrict.facilities[0].calculatedScore !== undefined);

    const fallbackFac = await fetchFacilityMetrics('FAC001');
    assert.equal(fallbackFac?.id, 'FAC001');
    assert.ok(fallbackFac?.grade);

    const missingFac = await fetchFacilityMetrics('FAC-UNKNOWN');
    assert.equal(missingFac, null);

    const actionRes = await dispatchFacilityAction('FAC001', 'DISPATCH_STOCK', 'Urgent restock');
    assert.equal(actionRes.success, true);
    assert.ok(actionRes.actionId.startsWith('ACT-HW-'));
    assert.ok(actionRes.messageEn.includes('Emergency stock dispatch'));

    globalThis.fetch = (async () =>
      new Response(JSON.stringify(MOCK_DISTRICT_DATA), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })) as typeof fetch;

    const liveDistrict = await fetchDistrictData();
    assert.equal(liveDistrict.district.name, MOCK_DISTRICT_DATA.district.name);
    assert.ok(liveDistrict.facilities.every((f) => typeof f.calculatedScore === 'number'));
  });
});
