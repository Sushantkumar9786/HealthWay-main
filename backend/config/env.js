/**
 * Centralized Backend Environment Configuration
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const crypto = require('crypto');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

const NODE_ENV = process.env.NODE_ENV || 'development';
const IS_PRODUCTION = NODE_ENV === 'production';
const IS_TEST = NODE_ENV === 'test';

/**
 * Resolve JWT secret securely.
 * Requires explicit JWT_SECRET in production; generates a process-local
 * ephemeral secret in development/test if unset so no hardcoded secret exists in source.
 */
function resolveJwtSecret() {
  const configured = process.env.JWT_SECRET && process.env.JWT_SECRET.trim();
  if (configured) {
    return configured;
  }
  if (IS_PRODUCTION) {
    throw new Error(
      'Fatal configuration error: JWT_SECRET environment variable is required when NODE_ENV=production.'
    );
  }
  const ephemeral = crypto.randomBytes(32).toString('hex');
  if (!IS_TEST) {
    console.warn(
      '[HealthWay Config] JWT_SECRET not set; using an ephemeral process-local secret for development.'
    );
  }
  return ephemeral;
}

/**
 * Resolve ABDM Gateway credentials with explicit sandbox-only behavior outside production.
 */
function resolveAbdmConfig() {
  const clientId = process.env.ABDM_CLIENT_ID && process.env.ABDM_CLIENT_ID.trim();
  const clientSecret = process.env.ABDM_CLIENT_SECRET && process.env.ABDM_CLIENT_SECRET.trim();
  const gatewayUrl = (process.env.ABDM_GATEWAY_URL && process.env.ABDM_GATEWAY_URL.trim()) || 'https://dev.abdm.gov.in/gateway';
  const demoOtp = (process.env.ABDM_DEMO_OTP && process.env.ABDM_DEMO_OTP.trim()) || '789123';

  if (IS_PRODUCTION && (!clientId || !clientSecret)) {
    console.warn(
      '[HealthWay Config] ABDM_CLIENT_ID or ABDM_CLIENT_SECRET is unset in production; ABDM bridge will run in sandbox simulation mode.'
    );
  }

  return {
    clientId: clientId || 'HW_SANDBOX_CLIENT',
    clientSecret: clientSecret || crypto.randomBytes(16).toString('hex'),
    gatewayUrl,
    demoOtp,
    sandboxMode: !clientId || !clientSecret || gatewayUrl.includes('dev.abdm.gov.in')
  };
}

const parsedPort = Number(process.env.PORT || 5000);

/**
 * Validated runtime configuration object for the HealthWay backend.
 */
const config = {
  nodeEnv: NODE_ENV,
  isProduction: IS_PRODUCTION,
  isTest: IS_TEST,
  port: Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 5000,
  jwtSecret: resolveJwtSecret(),
  jwtExpiresIn: (process.env.JWT_EXPIRES_IN && process.env.JWT_EXPIRES_IN.trim()) || '7d',
  corsOrigin: (process.env.CORS_ORIGIN && process.env.CORS_ORIGIN.trim()) || '*',
  abdm: resolveAbdmConfig()
};

module.exports = config;
