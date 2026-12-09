/**
 * Emergency Dispatch Repository - Pure Data Access & In-Memory State
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const activeEmergencies = new Map();

const helplinesCatalog = [
  { number: '108', service: 'Ambulance Emergency Response', agency: 'HealthWay Emergency Medical Services' },
  { number: '100', service: 'Police Control Room', agency: 'Emergency Police Dispatch' },
  { number: '101', service: 'Fire Brigade', agency: 'Fire and Rescue Services' },
  { number: '181', service: 'Women Helpline', agency: 'Women & Child Development Dept' },
  { number: '1098', service: 'Child Helpline', agency: 'Childline India Foundation' },
  { number: '1077', service: 'Disaster Management Control Room', agency: 'Disaster Management Dept' }
];

/**
 * Repository managing active 108 emergency dispatches and helpline directory.
 */
const emergencyRepository = {
  /**
   * Persists or updates an emergency dispatch record.
   * @param {string} emergencyId
   * @param {object} record
   * @returns {object}
   */
  save(emergencyId, record) {
    activeEmergencies.set(emergencyId, record);
    return record;
  },

  /**
   * Retrieves an active emergency dispatch record by ID.
   * @param {string} emergencyId
   * @returns {object | null}
   */
  findById(emergencyId) {
    return activeEmergencies.get(emergencyId) || null;
  },

  /**
   * Returns static HealthWay emergency helplines.
   * @returns {Array<object>}
   */
  getHelplines() {
    return [...helplinesCatalog];
  }
};

module.exports = emergencyRepository;
