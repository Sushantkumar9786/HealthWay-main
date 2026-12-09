import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { resetBrowserStorage } from './helpers/browserMocks';
import {
  SEED_HEALTH_CENTERS,
  SEED_DOCTORS,
  queueEngine,
  type ClientQueueData,
} from '../services/queueEngine';

describe('queueEngine', () => {
  beforeEach(() => {
    resetBrowserStorage();
  });

  it('exposes seeded health centers, doctors, and initial appointments', () => {
    assert.ok(SEED_HEALTH_CENTERS.length >= 4);
    assert.ok(SEED_DOCTORS.length >= 3);

    const allApts = queueEngine.getAppointments();
    assert.ok(allApts.length >= 5);

    const filtered = queueEngine.getAppointments('phc_baramati', 'Ramesh');
    assert.ok(filtered.length >= 1);
    assert.equal(filtered[0].healthCenterId, 'phc_baramati');
  });

  it('books appointments, checks in with priority ordering, and prevents duplicate check-in', () => {
    const centerId = 'sub_patas';
    const department = `General_Test_${Date.now()}`;

    const normalApt = queueEngine.bookAppointment({
      patient: { name: 'Normal Patient', phone: '9800000001', age: 30, gender: 'male' },
      healthCenterId: centerId,
      healthCenterName: 'Sub-Centre Patas',
      department,
      appointmentDate: new Date().toISOString(),
      timeSlot: { startTime: '10:00 AM', endTime: '10:30 AM' },
      type: 'regular',
      priority: 'normal',
      symptoms: ['Mild Cough'],
    });

    const urgentApt = queueEngine.bookAppointment({
      patient: { name: 'Urgent Patient', phone: '9800000002', age: 40, gender: 'female' },
      healthCenterId: centerId,
      healthCenterName: 'Sub-Centre Patas',
      department,
      appointmentDate: new Date().toISOString(),
      timeSlot: { startTime: '10:30 AM', endTime: '11:00 AM' },
      type: 'follow-up',
      priority: 'urgent',
      symptoms: ['High BP'],
    });

    const emergencyApt = queueEngine.bookAppointment({
      patient: { name: 'Emergency Patient', phone: '9800000003', age: 55, gender: 'male' },
      healthCenterId: centerId,
      healthCenterName: 'Sub-Centre Patas',
      department,
      appointmentDate: new Date().toISOString(),
      timeSlot: { startTime: '11:00 AM', endTime: '11:30 AM' },
      type: 'emergency',
      priority: 'emergency',
      symptoms: ['Chest Pain'],
    });

    const c1 = queueEngine.checkInPatient(normalApt.appointmentId, centerId, department);
    assert.equal(c1.success, true);

    const c2 = queueEngine.checkInPatient(urgentApt.appointmentId, centerId, department);
    assert.equal(c2.success, true);

    const c3 = queueEngine.checkInPatient(emergencyApt.appointmentId, centerId, department);
    assert.equal(c3.success, true);

    const dup = queueEngine.checkInPatient(normalApt.appointmentId, centerId, department);
    assert.equal(dup.success, false);

    assert.throws(() => queueEngine.checkInPatient('APT-INVALID', centerId, department), /not found/i);

    const status = queueEngine.getLiveQueueStatus(centerId, department);
    assert.equal(status.waitingCount, 3);
    assert.equal(status.waitingList[0].patientName, 'Emergency Patient');
    assert.equal(status.waitingList[1].patientName, 'Urgent Patient');
    assert.equal(status.waitingList[2].patientName, 'Normal Patient');

    // Call next serves emergency first, then urgent, then normal
    const firstCalled = queueEngine.callNextPatient(centerId, department);
    assert.equal(firstCalled.success, true);
    assert.equal(firstCalled.calledPatient?.patientName, 'Emergency Patient');

    const secondCalled = queueEngine.callNextPatient(centerId, department);
    assert.equal(secondCalled.success, true);
    assert.equal(secondCalled.calledPatient?.patientName, 'Urgent Patient');
    assert.equal(queueEngine.getLiveQueueStatus(centerId, department).completedCount, 1);

    const complete = queueEngine.completeConsultation(centerId, department);
    assert.equal(complete.success, true);
    assert.equal(queueEngine.getLiveQueueStatus(centerId, department).completedCount, 2);

    const noCurrent = queueEngine.completeConsultation(centerId, department);
    assert.equal(noCurrent.success, false);
  });

  it('handles walk-in patients, skipping, pausing/resuming, empty calls, and subscriptions', () => {
    const centerId = 'rh_junnar';
    const department = `Pediatrics_Test_${Date.now()}`;

    const events: ClientQueueData[] = [];
    const unsubscribe = queueEngine.subscribe((q) => events.push(q));

    const walkIn = queueEngine.addWalkInPatient(centerId, department, {
      name: 'WalkIn Child',
      phone: '9811223344',
      priority: 'urgent',
      age: 4,
      gender: 'male',
    });
    assert.equal(walkIn.success, true);
    assert.ok(events.length >= 1);

    const skipped = queueEngine.skipPatient(walkIn.tokenNumber!, centerId, department, 'Left early');
    assert.equal(skipped.success, true);
    assert.equal(queueEngine.getLiveQueueStatus(centerId, department).skippedCount, 1);

    const missingSkip = queueEngine.skipPatient(9999, centerId, department);
    assert.equal(missingSkip.success, false);

    const emptyCall = queueEngine.callNextPatient(centerId, department);
    assert.equal(emptyCall.success, false);

    queueEngine.pauseQueue(centerId, department, 'Doctor in emergency OT');
    assert.equal(queueEngine.getLiveQueueStatus(centerId, department).isPaused, true);
    assert.equal(queueEngine.getLiveQueueStatus(centerId, department).pauseReason, 'Doctor in emergency OT');

    queueEngine.resumeQueue(centerId, department);
    assert.equal(queueEngine.getLiveQueueStatus(centerId, department).isPaused, false);

    const countBeforeUnsub = events.length;
    unsubscribe();
    queueEngine.pauseQueue(centerId, department, 'After unsub');
    assert.equal(events.length, countBeforeUnsub);
  });
});
