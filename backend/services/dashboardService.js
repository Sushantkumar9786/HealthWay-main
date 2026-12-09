/**
 * District & Facility Dashboard Domain Service
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const dashboardRepository = require('../repositories/dashboardRepository');
const { NotFoundError } = require('../errors/AppError');

/**
 * Returns all public health facilities in the network.
 * @returns {Array<object>}
 */
function listFacilities() {
  return dashboardRepository.findAllFacilities();
}

/**
 * Returns high-level facility summary.
 * @returns {{ totalFacilities: number, facilities: Array<object> }}
 */
function getSummary() {
  const facilities = dashboardRepository.findAllFacilities();
  return {
    totalFacilities: facilities.length,
    facilities
  };
}

/**
 * Returns complete district operational overview including trends.
 * @returns {object}
 */
function getDistrictOverview() {
  const facilities = dashboardRepository.findAllFacilities();
  return {
    district: {
      name: 'Central Health District',
      state: 'HealthWay Network',
      population: 9429408,
      blocks: 13,
      totalFacilities: 847,
      officerInCharge: 'Dr. Bhagwan Pawar',
      officerRole: 'Regional Health Administrator'
    },
    summary: {
      totalPatients: 142847,
      consultationsToday: 3421,
      consultationsThisMonth: 89234,
      activeReferrals: 234,
      pendingReferrals: 67,
      medicinesOutOfStock: 23,
      highRiskPatients: 1847,
      overdueFollowUps: 312,
      staffPresent: 2847,
      staffTotal: 3120,
      attendanceRate: 91.3
    },
    facilities,
    trends: {
      consultations: [
        { date: '25 Nov', value: 3120, target: 3000 },
        { date: '26 Nov', value: 3456, target: 3000 },
        { date: '27 Nov', value: 2890, target: 3000 },
        { date: '28 Nov', value: 3234, target: 3000 },
        { date: '29 Nov', value: 3678, target: 3000 },
        { date: '30 Nov', value: 3421, target: 3000 }
      ],
      referrals: [65, 78, 56, 89, 72, 67],
      stockAlerts: [12, 18, 15, 22, 19, 23]
    }
  };
}

/**
 * Retrieves an individual facility operational view.
 * @param {string} facilityId
 * @returns {object}
 */
function getFacilityById(facilityId) {
  const facility = dashboardRepository.findFacilityById(facilityId);
  if (!facility) {
    throw new NotFoundError('Facility not found');
  }
  return facility;
}

/**
 * Dispatches a direct intervention action for a facility.
 * @param {string} facilityId
 * @param {{ actionType: string, notes?: string }} payload
 * @returns {object}
 */
function triggerFacilityAction(facilityId, { actionType, notes }) {
  const cleanActionType = actionType.trim();
  const actionId = `ACT-HW-${Date.now().toString(36).toUpperCase()}`;

  const actionRecord = {
    actionId,
    facilityId,
    actionType: cleanActionType,
    notes: typeof notes === 'string' ? notes.trim() : '',
    status: 'DISPATCHED',
    dispatchedAt: new Date().toISOString()
  };

  dashboardRepository.logAction(actionRecord);

  return {
    actionId,
    facilityId,
    actionType: cleanActionType,
    status: 'DISPATCHED',
    messageEn: `Action ${cleanActionType} successfully registered with identifier ${actionId}.`
  };
}

module.exports = {
  listFacilities,
  getSummary,
  getDistrictOverview,
  getFacilityById,
  triggerFacilityAction
};
