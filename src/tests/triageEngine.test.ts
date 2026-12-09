import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { resetBrowserStorage } from './helpers/browserMocks';
import {
  TRIAGE_LEVELS,
  SYMPTOM_DATABASE,
  CHRONIC_CONDITIONS,
  getAgeModifier,
  getDurationModifier,
  calculateTriage,
  getTriageQueue,
  saveTriageEntry,
  updateTriageEntryStatus,
  type TriageFormData,
} from '../services/triageEngine';

function buildBaseForm(overrides: Partial<TriageFormData> = {}): TriageFormData {
  return {
    patientName: 'Asha Devi',
    age: 30,
    gender: 'female',
    duration: 'days',
    symptoms: [],
    ...overrides,
  };
}

describe('triageEngine', () => {
  beforeEach(() => {
    resetBrowserStorage();
  });

  it('exposes complete triage levels, symptom database, and chronic conditions', () => {
    assert.deepEqual(Object.keys(TRIAGE_LEVELS), ['RED', 'ORANGE', 'YELLOW', 'GREEN']);
    assert.ok(SYMPTOM_DATABASE.critical.length >= 7);
    assert.ok(SYMPTOM_DATABASE.urgent.length >= 9);
    assert.ok(SYMPTOM_DATABASE.semiUrgent.length >= 8);
    assert.ok(SYMPTOM_DATABASE.nonUrgent.length >= 8);
    assert.ok(CHRONIC_CONDITIONS.length >= 7);
  });

  it('computes age modifiers accurately at boundary ages', () => {
    assert.equal(getAgeModifier(0.5), 2.0);
    assert.equal(getAgeModifier(0), 2.0);
    assert.equal(getAgeModifier(1), 1.7);
    assert.equal(getAgeModifier(4), 1.7);
    assert.equal(getAgeModifier(5), 1.0);
    assert.equal(getAgeModifier(49), 1.0);
    assert.equal(getAgeModifier(50), 1.2);
    assert.equal(getAgeModifier(64), 1.2);
    assert.equal(getAgeModifier(65), 1.5);
    assert.equal(getAgeModifier(80), 1.5);
  });

  it('computes duration modifiers accurately including fallback', () => {
    assert.equal(getDurationModifier('sudden'), 1.5);
    assert.equal(getDurationModifier('hours'), 1.3);
    assert.equal(getDurationModifier('day'), 1.1);
    assert.equal(getDurationModifier('days'), 1.0);
    assert.equal(getDurationModifier('week'), 0.9);
    assert.equal(getDurationModifier('weeks'), 0.8);
    assert.equal(getDurationModifier('unknown'), 1.0);
  });

  it('classifies critical symptoms and critical SpO2 (<90%) as RED', () => {
    const chestPain = calculateTriage(buildBaseForm({ symptoms: ['chest_pain'] }));
    assert.equal(chestPain.triageLevel.level, 'RED');
    assert.ok(chestPain.referenceId.startsWith('TRG-'));
    assert.equal(chestPain.symptomDetails.length, 1);
    assert.ok(chestPain.recommendationsEn.length >= 4);

    const lowSpo2 = calculateTriage(
      buildBaseForm({
        symptoms: ['mild_cold'],
        vitalSigns: { spo2: 87 },
      })
    );
    assert.equal(lowSpo2.triageLevel.level, 'RED');
    assert.ok(lowSpo2.vitalFlags.some((f) => f.includes('Critical SpO2')));
  });

  it('classifies urgent symptoms and abnormal vital thresholds as ORANGE', () => {
    const highFever = calculateTriage(buildBaseForm({ symptoms: ['high_fever'] }));
    assert.equal(highFever.triageLevel.level, 'ORANGE');

    const abnormalPulse = calculateTriage(
      buildBaseForm({ vitalSigns: { heartRate: 162 } })
    );
    assert.equal(abnormalPulse.triageLevel.level, 'ORANGE');
    assert.ok(abnormalPulse.vitalFlags.some((f) => f.includes('Abnormal Pulse')));

    const extremeTemp = calculateTriage(
      buildBaseForm({ vitalSigns: { temperature: 104.5 } })
    );
    assert.equal(extremeTemp.triageLevel.level, 'ORANGE');
    assert.ok(extremeTemp.vitalFlags.some((f) => f.includes('Extreme High Temp')));

    const hypertensiveCrisis = calculateTriage(
      buildBaseForm({ vitalSigns: { bloodPressure: '185/110' } })
    );
    assert.equal(hypertensiveCrisis.triageLevel.level, 'ORANGE');
    assert.ok(hypertensiveCrisis.vitalFlags.some((f) => f.includes('Hypertensive Crisis')));
  });

  it('classifies semi-urgent symptoms and mild vital elevations as YELLOW', () => {
    const modFever = calculateTriage(buildBaseForm({ symptoms: ['moderate_fever'] }));
    assert.equal(modFever.triageLevel.level, 'YELLOW');
    assert.equal(modFever.score, 4);

    const elevatedBp = calculateTriage(
      buildBaseForm({ vitalSigns: { bloodPressure: '145/90' } })
    );
    assert.equal(elevatedBp.triageLevel.level, 'YELLOW');
    assert.ok(elevatedBp.vitalFlags.some((f) => f.includes('Elevated BP')));
  });

  it('classifies mild symptoms with normal vitals as GREEN and ignores unknown symptom IDs', () => {
    const mild = calculateTriage(
      buildBaseForm({
        patientName: '',
        gender: '',
        symptoms: ['mild_cold', 'nonexistent_symptom'],
        vitalSigns: { spo2: 98, heartRate: 76, temperature: 98.6, bloodPressure: '120/80' },
      })
    );
    assert.equal(mild.triageLevel.level, 'GREEN');
    assert.equal(mild.symptomDetails.length, 1);
    assert.equal(mild.vitalFlags.length, 0);
    assert.equal(mild.patientSummary.name, 'Patient');
    assert.equal(mild.patientSummary.gender, 'Not specified');
  });

  it('applies chronic condition and pregnancy risk multipliers and maternal triggers', () => {
    const baseSemi = calculateTriage(buildBaseForm({ symptoms: ['moderate_fever'] }));
    const chronic = calculateTriage(
      buildBaseForm({
        symptoms: ['moderate_fever'],
        existingConditions: ['diabetes'],
      })
    );
    assert.ok(chronic.score > baseSemi.score);

    const pregnantMaternal = calculateTriage(
      buildBaseForm({
        isPregnant: true,
        symptoms: ['severe_abdominal'],
      })
    );
    assert.ok(['ORANGE', 'RED'].includes(pregnantMaternal.triageLevel.level));
    assert.equal(pregnantMaternal.patientSummary.isPregnant, true);
  });

  it('persists triage queue with priority ordering and status updates', () => {
    const initialQueue = getTriageQueue();
    assert.ok(initialQueue.length >= 3);

    const greenResult = calculateTriage(buildBaseForm({ patientName: 'Green Case', symptoms: ['mild_cold'] }));
    const redResult = calculateTriage(buildBaseForm({ patientName: 'Red Case', symptoms: ['chest_pain'] }));
    const orangeResult = calculateTriage(buildBaseForm({ patientName: 'Orange Case', symptoms: ['high_fever'] }));

    const greenEntry = saveTriageEntry(greenResult, 'PHC Shirur');
    const redEntry = saveTriageEntry(redResult, 'PHC Shirur');
    const orangeEntry = saveTriageEntry(orangeResult, 'PHC Shirur');

    const queue = getTriageQueue();
    assert.equal(queue[0].id, redEntry.id);
    const orangeIndex = queue.findIndex((q) => q.id === orangeEntry.id);
    const firstNonRedIndex = queue.findIndex((q) => q.triageLevel !== 'RED');
    assert.equal(orangeIndex, firstNonRedIndex);
    assert.equal(queue[queue.length - 1].id, greenEntry.id);

    updateTriageEntryStatus(redEntry.id, 'in-progress');
    const updated = getTriageQueue().find((q) => q.id === redEntry.id);
    assert.equal(updated?.status, 'in-progress');
  });
});
