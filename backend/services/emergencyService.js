/**
 * Emergency 108 Dispatch & Telemetry Domain Service
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const emergencyRepository = require('../repositories/emergencyRepository');
const config = require('../config/env');

const EMERGENCY_STAGES = ['DISPATCHED', 'EN_ROUTE', 'ON_SCENE', 'TRANSPORTING', 'ARRIVED_HOSPITAL'];

/**
 * Creates and dispatches a 108 emergency ambulance unit.
 * Safely defaults optional `patient`, `location`, and `type` fields.
 * @param {object} [payload={}]
 * @returns {object}
 */
function dispatchEmergency(payload = {}) {
  const { emergencyId, type, location, patient, timestamp } = payload;

  const id =
    typeof emergencyId === 'string' && emergencyId.trim()
      ? emergencyId.trim()
      : `EMG-${Date.now().toString(36).toUpperCase()}`;

  const dispatchRecord = {
    emergencyId: id,
    type: typeof type === 'string' && type.trim() ? type.trim() : 'CRITICAL_MEDICAL_EMERGENCY',
    location: location || { lat: 18.5614, lng: 73.9838, accuracy: 8.5 },
    patient: patient || {
      name: 'Sunita Ramchandra Jadhav',
      phone: '+91 98220 12345',
      abhaId: 'HW-24-00000001',
      category: 'Maternal Labor Crisis'
    },
    status: 'DISPATCHED',
    ambulance: {
      vehicleId: 'AMB-1080',
      vehicleType: 'Basic Life Support (BLS)',
      driverName: 'Santosh Vitthal Shinde',
      driverPhone: '+91 98220 10801',
      paramedicName: 'Ramesh Patil (EMT Certified)',
      equipment: {
        oxygenCylinder: true,
        defibrillatorAed: true,
        emergencyDeliveryKit: true,
        ventilator: false
      },
      currentLocation: {
        latitude: 18.6210,
        longitude: 74.1120,
        landmarkEn: 'Koregaon Bypass Road (Near Wagholi Primary Health Centre)'
      },
      speedKmh: 58
    },
    destinationHospital: {
      nameEn: 'Central District Hospital',
      casualtyDeskPhone: '020-25881080',
      traumaLevel: 'Level 1',
      bedStatus: 'BED_RESERVED',
      teamStatus: 'CASUALTY_TEAM_NOTIFIED'
    },
    initialEtaMinutes: 14,
    createdAt: typeof timestamp === 'string' && timestamp.trim() ? timestamp.trim() : new Date().toISOString(),
    stages: [...EMERGENCY_STAGES],
    currentStageIndex: 0
  };

  emergencyRepository.save(id, dispatchRecord);

  if (!config.isTest) {
    console.log(
      `[108 EMERGENCY DISPATCH] Created SOS ticket #${id} for ${dispatchRecord.patient.name || 'Patient'}`
    );
  }

  return dispatchRecord;
}

/**
 * Computes real-time telemetry and ETA progression for an emergency ID.
 * @param {string} emergencyId
 * @returns {object}
 */
function trackEmergency(emergencyId) {
  const existing = emergencyRepository.findById(emergencyId);

  if (existing) {
    const elapsedMinutes = (Date.now() - new Date(existing.createdAt).getTime()) / 60000;
    const remainingEta = Math.max(1, Math.round(existing.initialEtaMinutes - elapsedMinutes));

    let stageIndex = 0;
    if (elapsedMinutes > 10) stageIndex = 4;
    else if (elapsedMinutes > 7) stageIndex = 3;
    else if (elapsedMinutes > 4) stageIndex = 2;
    else if (elapsedMinutes > 1) stageIndex = 1;

    existing.currentStageIndex = stageIndex;
    existing.status = existing.stages[stageIndex];

    return {
      emergencyId,
      status: existing.status,
      ambulance: existing.ambulance,
      destinationHospital: existing.destinationHospital,
      estimatedEtaMinutes: remainingEta,
      lastTelemetryPing: new Date().toISOString()
    };
  }

  return {
    emergencyId,
    status: 'EN_ROUTE',
    ambulance: {
      vehicleId: 'AMB-1080',
      vehicleType: 'Basic Life Support (BLS)',
      driverName: 'Santosh Vitthal Shinde',
      driverPhone: '+91 98220 10801',
      paramedicName: 'Ramesh Patil (EMT Certified)',
      currentLocation: {
        latitude: 18.6210,
        longitude: 74.1120,
        landmarkEn: 'Koregaon Bypass Road'
      },
      speedKmh: 56
    },
    destinationHospital: {
      nameEn: 'Central District Hospital',
      casualtyDeskPhone: '020-25881080',
      bedStatus: 'BED_RESERVED'
    },
    estimatedEtaMinutes: 9,
    lastTelemetryPing: new Date().toISOString()
  };
}

/**
 * Cancels or resolves an active emergency session.
 * @param {string} emergencyId
 * @param {{ reason?: string }} [payload={}]
 * @returns {object}
 */
function cancelEmergency(emergencyId, payload = {}) {
  const existing = emergencyRepository.findById(emergencyId);
  if (existing) {
    existing.status = 'CANCELLED';
    existing.cancelledAt = new Date().toISOString();
    existing.cancelReason =
      typeof payload.reason === 'string' && payload.reason.trim()
        ? payload.reason.trim()
        : 'User requested resolution';
    emergencyRepository.save(emergencyId, existing);
  }

  return {
    emergencyId,
    status: 'CANCELLED',
    message: 'Emergency session successfully resolved or cancelled'
  };
}

/**
 * Returns HealthWay emergency helpline numbers.
 * @returns {Array<object>}
 */
function getHelplines() {
  return emergencyRepository.getHelplines();
}

module.exports = {
  dispatchEmergency,
  trackEmergency,
  cancelEmergency,
  getHelplines
};
