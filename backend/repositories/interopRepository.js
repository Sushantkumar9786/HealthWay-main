/**
 * Interoperability Systems Repository - Pure Data Access & Seed Store
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const externalSystems = [
  {
    systemId: 'SYS-ABDM-01',
    systemCode: 'ABDM',
    systemName: 'Ayushman Bharat Digital Mission (NHA)',
    description: 'National digital health backbone, ABHA creation, electronic consent and federated health records exchange.',
    baseUrl: 'https://gateway.abdm.gov.in/v0.5',
    authType: 'OAUTH2',
    status: 'ACTIVE',
    lastSyncTimestamp: new Date().toISOString(),
    pendingRecordsCount: 0,
    syncErrorsCount: 0,
    metrics: { totalTransferred: 14820, successRate: 100.0, lastLatencyMs: 142 }
  },
  {
    systemId: 'SYS-NHM-02',
    systemCode: 'NHM',
    systemName: 'National Health Mission Portal',
    description: 'Central portal for national health program reporting, reproductive child health, and grant utilization.',
    baseUrl: 'https://nhm.gov.in/api/v2',
    authType: 'API_KEY',
    status: 'CONNECTED',
    lastSyncTimestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    pendingRecordsCount: 3,
    syncErrorsCount: 0,
    metrics: { totalTransferred: 3420, successRate: 99.4, lastLatencyMs: 210 }
  },
  {
    systemId: 'SYS-HMIS-03',
    systemCode: 'HMIS',
    systemName: 'Health Management Information System (MoHFW)',
    description: 'Government of India monthly facility reporting portal for Forms 1 through 12 across 847 public health units.',
    baseUrl: 'https://hmis.mohfw.gov.in/gateway',
    authType: 'API_KEY',
    status: 'CONNECTED',
    lastSyncTimestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    pendingRecordsCount: 0,
    syncErrorsCount: 0,
    metrics: { totalTransferred: 847, successRate: 98.8, lastLatencyMs: 312 }
  },
  {
    systemId: 'SYS-MCTS-04',
    systemCode: 'MCTS',
    systemName: 'Mother & Child Tracking System',
    description: 'Name-based tracking of pregnant women and infants for complete antenatal care and immunization scheduling.',
    baseUrl: 'https://rch.nhm.gov.in/mcts/api',
    authType: 'OAUTH2',
    status: 'CONNECTED',
    lastSyncTimestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
    pendingRecordsCount: 5,
    syncErrorsCount: 0,
    metrics: { totalTransferred: 2032, successRate: 99.1, lastLatencyMs: 185 }
  },
  {
    systemId: 'SYS-NIKSHAY-05',
    systemCode: 'NIKSHAY',
    systemName: 'Nikshay TB Portal & DBT Disbursal',
    description: 'National Tuberculosis Elimination Program tracking, CBNAAT test registration, and Nikshay Poshan Yojana Direct Benefit Transfers.',
    baseUrl: 'https://nikshay.in/api/v1',
    authType: 'BEARER',
    status: 'CONNECTED',
    lastSyncTimestamp: new Date(Date.now() - 120 * 60 * 1000).toISOString(),
    pendingRecordsCount: 2,
    syncErrorsCount: 0,
    metrics: { totalTransferred: 302, successRate: 97.5, lastLatencyMs: 245 }
  },
  {
    systemId: 'SYS-COWIN-06',
    systemCode: 'COWIN',
    systemName: 'CoWIN / Universal Immunization Platform (U-WIN)',
    description: 'National digital vaccination registry, automated beneficiary badge issuance and QR-verifiable vaccination certificates.',
    baseUrl: 'https://api.cowin.gov.in/public/v2',
    authType: 'BEARER',
    status: 'CONNECTED',
    lastSyncTimestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    pendingRecordsCount: 0,
    syncErrorsCount: 0,
    metrics: { totalTransferred: 9240, successRate: 100.0, lastLatencyMs: 98 }
  },
  {
    systemId: 'SYS-NCD-07',
    systemCode: 'NCD',
    systemName: 'National NCD Portal (Hypertension & Diabetes)',
    description: 'Population-based universal screening for Non-Communicable Diseases in 30+ adults with referral tracking.',
    baseUrl: 'https://ncd.nhp.gov.in/api',
    authType: 'API_KEY',
    status: 'CONNECTED',
    lastSyncTimestamp: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
    pendingRecordsCount: 8,
    syncErrorsCount: 0,
    metrics: { totalTransferred: 4890, successRate: 96.8, lastLatencyMs: 290 }
  }
];

/**
 * Repository managing external health interoperability connectors.
 */
const interopRepository = {
  /**
   * Returns all configured external interoperability systems.
   * @returns {Array<object>}
   */
  findAllSystems() {
    return [...externalSystems];
  },

  /**
   * Finds a connected system by systemCode (case-insensitive).
   * @param {string} systemCode
   * @returns {object | null}
   */
  findByCode(systemCode) {
    if (!systemCode) return null;
    const code = String(systemCode).trim().toUpperCase();
    return externalSystems.find((s) => s.systemCode === code) || null;
  }
};

module.exports = interopRepository;
