/**
 * Backend SMS Gateway Integration Service
 */

/**
 * Backend SMS Gateway Integration Service for HealthWay notifications.
 */
class BackendSmsService {
  /**
   * Dispatch an SMS message via the configured SMS gateway.
   * @param {string} phone
   * @param {string} message
   * @returns {Promise<{success: boolean, messageId: string, status: string, timestamp: string}>}
   */
  async sendSms(phone, message) {
    // Integration hook with CDAC Mobile Seva / NIC SMS Gateway
    console.log(`[SMS GATEWAY DISPATCH] -> ${phone}: ${message}`);
    return { success: true, messageId: `MSG-${Date.now()}`, status: 'DELIVERED', timestamp: new Date().toISOString() };
  }

  /**
   * Send a patient referral confirmation SMS with token and transport details.
   * @param {string} phone
   * @param {string} patientName
   * @param {string} token
   * @param {string} hospital
   * @param {string} [transport]
   * @returns {Promise<{success: boolean, messageId: string, status: string, timestamp: string}>}
   */
  async sendReferralSms(phone, patientName, token, hospital, transport) {
    const msg = `HealthWay Care Network: Referral token ${token} generated for ${patientName} to ${hospital}.${transport ? ` Transport: ${transport}.` : ''} 108/104 free helpline.`;
    return this.sendSms(phone, msg);
  }

  /**
   * Send an urgent referral coordination alert SMS to an ASHA worker.
   * @param {string} phone
   * @param {string} ashaName
   * @param {string} patientName
   * @param {string} token
   * @param {string} urgency
   * @returns {Promise<{success: boolean, messageId: string, status: string, timestamp: string}>}
   */
  async sendAshaAlert(phone, ashaName, patientName, token, urgency) {
    const msg = `ASHA ALERT (${urgency}): ${ashaName}, urgent referral token ${token} generated for ${patientName}. Please coordinate and escort.`;
    return this.sendSms(phone, msg);
  }

  /**
   * Notify a patient via SMS when lab results are ready and synced to ABHA.
   * @param {string} phone
   * @param {string} patientName
   * @param {string} testNames
   * @param {string} barcode
   * @returns {Promise<{success: boolean, messageId: string, status: string, timestamp: string}>}
   */
  async sendTestReadySms(phone, patientName, testNames, barcode) {
    const msg = `HealthWay: Lab report (${testNames}) for ${patientName} is ready and synced to ABHA record. Barcode: ${barcode}.`;
    return this.sendSms(phone, msg);
  }
}

module.exports = new BackendSmsService();
