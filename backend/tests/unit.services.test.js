/**
 * Backend Services, Errors, Validators & Repositories Unit Test Suite (node:test)
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

process.env.NODE_ENV = 'test';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

const {
  AppError,
  ValidationError,
  UnauthorizedError,
  ForbiddenError,
  NotFoundError,
  ConflictError
} = require('../errors/AppError');
const {
  isPlainObject,
  isNonEmptyString,
  ensurePlainBody,
  assertOptionalStrings,
  parsePaginationParams,
  validateExportFormat,
  escapeCsvField,
  toCsv
} = require('../middleware/validate');
const { asyncHandler, notFoundHandler, errorHandler } = require('../middleware/errorHandler');
const config = require('../config/env');
const UserModel = require('../models/User');

const FhirBuilder = require('../services/fhirBuilder');
const consentService = require('../services/consentService');
const nhmReporter = require('../services/nhmReporter');
const reminderService = require('../services/reminderService');
const smsService = require('../services/smsService');
const abdmGateway = require('../services/abdmGateway');
const authService = require('../services/authService');
const referralService = require('../services/referralService');
const diagnosticService = require('../services/diagnosticService');
const medicineService = require('../services/medicineService');
const highRiskService = require('../services/highRiskService');
const dashboardService = require('../services/dashboardService');
const emergencyService = require('../services/emergencyService');
const followUpService = require('../services/followUpService');
const stockAlertService = require('../services/stockAlertService');

function createMockRes() {
  return {
    statusCode: 200,
    headersSent: false,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      this.headersSent = true;
      return this;
    }
  };
}

describe('AppError hierarchy & errorHandler', () => {
  it('constructs all AppError subclasses with expected status codes and error codes', () => {
    const base = new AppError('Base failure', 502, 'BAD_GATEWAY', [{ field: 'upstream' }]);
    assert.equal(base.statusCode, 502);
    assert.equal(base.code, 'BAD_GATEWAY');
    assert.equal(base.isOperational, true);
    assert.deepEqual(base.details, [{ field: 'upstream' }]);

    assert.equal(new ValidationError('Bad input').statusCode, 400);
    assert.equal(new ValidationError().code, 'VALIDATION_ERROR');
    assert.equal(new UnauthorizedError().statusCode, 401);
    assert.equal(new UnauthorizedError().code, 'UNAUTHORIZED');
    assert.equal(new ForbiddenError().statusCode, 403);
    assert.equal(new ForbiddenError().code, 'FORBIDDEN');
    assert.equal(new NotFoundError().statusCode, 404);
    assert.equal(new NotFoundError().code, 'NOT_FOUND');
    assert.equal(new ConflictError().statusCode, 409);
    assert.equal(new ConflictError().code, 'CONFLICT');
  });

  it('formats operational errors without stack leakage and masks unexpected 500s in production', () => {
    const res400 = createMockRes();
    errorHandler(new ValidationError('Invalid field', [{ field: 'name' }]), {}, res400, () => {});
    assert.equal(res400.statusCode, 400);
    assert.equal(res400.body.success, false);
    assert.equal(res400.body.code, 'VALIDATION_ERROR');
    assert.deepEqual(res400.body.details, [{ field: 'name' }]);
    assert.equal(res400.body.stack, undefined);

    const resMalformed = createMockRes();
    const parseErr = new SyntaxError('Unexpected token');
    parseErr.status = 400;
    errorHandler(parseErr, {}, resMalformed, () => {});
    assert.equal(resMalformed.statusCode, 400);
    assert.equal(resMalformed.body.code, 'VALIDATION_ERROR');

    const prevProd = config.isProduction;
    try {
      config.isProduction = true;
      const res500 = createMockRes();
      errorHandler(new Error('Database connection string leaked'), {}, res500, () => {});
      assert.equal(res500.statusCode, 500);
      assert.equal(res500.body.error, 'Internal Server Error');
      assert.equal(res500.body.code, 'INTERNAL_ERROR');
      assert.equal(res500.body.stack, undefined);
    } finally {
      config.isProduction = prevProd;
    }
  });

  it('wraps async rejections via asyncHandler and generates NotFoundError in notFoundHandler', async () => {
    let forwardedErr = null;
    const handler = asyncHandler(async () => {
      throw new NotFoundError('Async missing item');
    });
    await handler({}, {}, (err) => {
      forwardedErr = err;
    });
    assert.ok(forwardedErr instanceof NotFoundError);

    let notFoundErr = null;
    notFoundHandler({ method: 'GET', originalUrl: '/api/missing' }, {}, (err) => {
      notFoundErr = err;
    });
    assert.ok(notFoundErr instanceof NotFoundError);
    assert.ok(notFoundErr.message.includes('/api/missing'));
  });
});

describe('validate helpers', () => {
  it('validates plain objects, strings, pagination bounds, export formats, and RFC 4180 CSV escaping', () => {
    assert.equal(isPlainObject({ a: 1 }), true);
    assert.equal(isPlainObject([]), false);
    assert.equal(isPlainObject(null), false);
    assert.equal(isNonEmptyString(' abc '), true);
    assert.equal(isNonEmptyString('   '), false);

    assert.deepEqual(ensurePlainBody(undefined, true), {});
    assert.throws(() => ensurePlainBody(undefined, false), ValidationError);
    assert.throws(() => ensurePlainBody(['not', 'object'], true), ValidationError);

    assert.doesNotThrow(() => assertOptionalStrings({ note: 'ok' }, ['note']));
    assert.throws(() => assertOptionalStrings({ note: 123 }, ['note']), ValidationError);
    assert.throws(() => assertOptionalStrings({ note: '   ' }, ['note'], false), ValidationError);

    assert.deepEqual(parsePaginationParams({}), { hasPagination: false, page: null, limit: null });
    assert.deepEqual(parsePaginationParams({ page: '2', limit: '15' }), {
      hasPagination: true,
      page: 2,
      limit: 15
    });
    assert.throws(() => parsePaginationParams({ page: '0', limit: '10' }), ValidationError);
    assert.throws(() => parsePaginationParams({ page: '1', limit: '101' }), ValidationError);
    assert.throws(() => parsePaginationParams({ page: '1.5', limit: '10' }), ValidationError);

    assert.equal(validateExportFormat(undefined, 'csv'), 'csv');
    assert.equal(validateExportFormat('CSV'), 'csv');
    assert.equal(validateExportFormat('Json'), 'json');
    assert.throws(() => validateExportFormat('xml'), ValidationError);
    assert.throws(() => validateExportFormat(123), ValidationError);

    assert.equal(escapeCsvField(null), '');
    assert.equal(escapeCsvField('plain'), 'plain');
    assert.equal(escapeCsvField('a,b'), '"a,b"');
    assert.equal(escapeCsvField('say "hi"'), '"say ""hi"""');
    assert.equal(escapeCsvField('line1\nline2'), '"line1\nline2"');

    const csv = toCsv(['ID', 'Notes'], [['1', 'Hello, "World"']]);
    assert.equal(csv, 'ID,Notes\n1,"Hello, ""World"""');
  });
});

describe('User model & authService', () => {
  it('stores bcrypt hashes with zero plaintext password fields and verifies passwords securely', () => {
    const rawUsers = UserModel.getAllUsers(false);
    assert.ok(rawUsers.length >= 7);
    for (const user of rawUsers) {
      assert.equal('password' in user, false);
      assert.equal(typeof user.passwordHash, 'string');
      assert.ok(user.passwordHash.startsWith('$2'));
    }

    const prachi = UserModel.findUserByUsername('prachi-ashaworker');
    assert.ok(prachi);
    assert.equal(UserModel.verifyPassword('Asha@Prachi2026', prachi), true);
    assert.equal(UserModel.verifyPassword('WrongPass', prachi), false);
    assert.equal(UserModel.verifyPassword('', prachi), false);

    assert.equal(UserModel.canAccessPortal('admin', '/any/admin/route'), true);
    assert.equal(UserModel.canAccessPortal('asha', '/asha/patients'), true);
    assert.equal(UserModel.canAccessPortal('asha', '/admin/finances'), false);
    assert.equal(UserModel.canAccessPortal('doctor', ''), false);
  });

  it('authenticates, registers, validates JWT profiles, and checks permissions via authService', () => {
    const loginRes = authService.login({ username: 'dr.shinde', password: 'Doctor@123' });
    assert.ok(loginRes.token);
    assert.equal(loginRes.user.role, 'doctor');
    assert.equal('passwordHash' in loginRes.user, false);
    assert.equal('password' in loginRes.user, false);

    assert.throws(
      () => authService.login({ username: 'dr.shinde', password: 'WrongPassword' }),
      UnauthorizedError
    );

    const profile = authService.getProfileFromToken(loginRes.token);
    assert.equal(profile.user.username, 'dr.shinde');

    assert.throws(() => authService.getProfileFromToken('invalid.jwt.token'), UnauthorizedError);

    const uname = `unit-user-${Date.now()}`;
    const signupRes = authService.signup({
      username: uname,
      password: 'Password@123',
      role: 'asha',
      name: 'Unit Worker'
    });
    assert.equal(signupRes.user.username, uname);

    assert.throws(
      () =>
        authService.signup({
          username: uname,
          password: 'Password@123',
          role: 'asha',
          name: 'Duplicate Worker'
        }),
      ConflictError
    );

    const perm = authService.verifyPermission({
      role: 'doctor',
      portalPath: '/referrals',
      permission: 'referral:review'
    });
    assert.equal(perm.allowed, true);
    assert.throws(
      () => authService.verifyPermission({ role: 'superadmin', portalPath: '/admin' }),
      ValidationError
    );
  });
});

describe('referralService, diagnosticService, medicineService & stockAlertService', () => {
  it('supports referral pagination, CSV/JSON export, lifecycle updates, and NotFoundError', () => {
    const paged = referralService.listReferrals({ page: 1, limit: 2 });
    assert.equal(paged.pagination.page, 1);
    assert.equal(paged.pagination.limit, 2);
    assert.ok(paged.data.length <= 2);

    const csvExport = referralService.exportReferrals('csv');
    assert.equal(csvExport.format, 'csv');
    assert.ok(csvExport.content.includes('Referral ID'));

    const created = referralService.createReferral({
      patientNameEn: 'Rani Patil',
      conditionEn: 'High-risk ANC, Grade 2',
      urgency: 'URGENT'
    });
    assert.equal(created.stage, 'CREATED');

    const updated = referralService.updateStage(created.referralId, {
      stage: 'ACCEPTED',
      notes: 'Bed confirmed'
    });
    assert.equal(updated.stage, 'ACCEPTED');

    assert.throws(() => referralService.getReferralById('REF-NONEXISTENT'), NotFoundError);
    assert.throws(
      () => referralService.updateStage('REF-NONEXISTENT', { stage: 'ACCEPTED' }),
      NotFoundError
    );
  });

  it('handles diagnostic order creation, status transitions, results upload, and 404 guards', () => {
    const order = diagnosticService.createOrder({
      patientNameEn: 'Suman Pawar',
      testCode: 'CBC-01',
      testNameEn: 'Complete Blood Count'
    });
    assert.equal(order.status, 'ORDERED');

    const updated = diagnosticService.updateOrderStatus(order.orderId, 'processing');
    assert.equal(updated.status, 'PROCESSING');

    const resultRes = diagnosticService.uploadOrderResults(order.orderId, {
      results: { hb: '11.8 g/dL' },
      impression: 'Normal',
      hasCriticalValue: false
    });
    assert.equal(resultRes.order.status, 'COMPLETED');

    assert.throws(() => diagnosticService.getOrderById('ORD-MISSING'), NotFoundError);
    assert.throws(
      () => diagnosticService.uploadOrderResults('ORD-MISSING', { results: {} }),
      NotFoundError
    );
  });

  it('looks up catalog minimumStockDefault vs 100 fallback and audits facility stock via stockAlertService', async () => {
    const catalogUpdate = medicineService.updateStock({
      facilityId: 'FAC001',
      medicineId: 'MED-001',
      quantity: 120
    });
    assert.equal(catalogUpdate.minimumStock, 500);
    assert.equal(catalogUpdate.status, 'CRITICAL'); // 120 < 500 * 0.25 (125)

    const adhocUpdate = medicineService.updateStock({
      facilityId: 'FAC001',
      medicineId: 'MED-ADHOC-UNIT',
      quantity: 120
    });
    assert.equal(adhocUpdate.minimumStock, 100);
    assert.equal(adhocUpdate.status, 'ADEQUATE');

    assert.throws(() => medicineService.getMedicineById('MED-MISSING'), NotFoundError);

    const medExport = medicineService.exportMedicines('json');
    assert.equal(medExport.format, 'json');
    assert.ok(medExport.content.count >= 18);

    const audit = await stockAlertService.checkFacilityStockLevels('FAC001');
    assert.equal(audit.facilityId, 'FAC001');
    assert.ok(audit.totalChecked > 0);
    assert.ok(Array.isArray(audit.alertsGenerated));

    const autoIndent = await stockAlertService.dispatchWarehouseAutoIndent('FAC001', [
      { medicineId: 'MED-001', requestedQuantity: 500 }
    ]);
    assert.equal(autoIndent.dispatched, true);
    assert.equal(autoIndent.itemsCount, 1);

    medicineService.subscribeAlert({
      phone: '9800112233',
      medicineId: 'MED-001',
      facilityId: 'FAC001'
    });
    const notifyRes = await stockAlertService.notifySubscribedPatients('FAC001', 'MED-001', 500);
    assert.equal(notifyRes.success, true);
    assert.ok(notifyRes.messagesDispatched >= 1);
  });
});

describe('highRiskService, followUpService, dashboardService & emergencyService', () => {
  it('evaluates live overdue cohorts in followUpService and manages high-risk patients', async () => {
    const created = highRiskService.createPatient({
      nameEn: 'Meena Shinde',
      category: 'PREGNANT',
      assignedAsha: 'Prachi Patil',
      nextScheduledDate: new Date(Date.now() - 8 * 86400 * 1000).toISOString()
    });
    assert.ok(created.patientId.startsWith('HRP-'));

    const evalRes = await followUpService.evaluateDailySchedules();
    assert.ok(evalRes.overdueFound >= 1);
    assert.equal(evalRes.alertsDispatched, evalRes.overdueFound);

    const day1 = await followUpService.triggerDay1AshaAlert(created);
    assert.equal(day1.messageType, 'DAY_1_OVERDUE_ASHA_ALERT');
    assert.equal(day1.sent, true);

    assert.throws(() => highRiskService.getPatientById('HRP-MISSING'), NotFoundError);
  });

  it('retrieves dashboard summaries and dispatches facility/emergency actions', () => {
    const overview = dashboardService.getDistrictOverview();
    assert.ok(overview.facilities.length >= 7);
    assert.throws(() => dashboardService.getFacilityById('FAC-MISSING'), NotFoundError);

    const facAction = dashboardService.triggerFacilityAction('FAC001', {
      actionType: 'DISPATCH_STOCK',
      notes: 'Replenish EDL'
    });
    assert.equal(facAction.status, 'DISPATCHED');

    const sos = emergencyService.dispatchEmergency({ type: 'OBSTETRIC_EMERGENCY' });
    assert.equal(sos.status, 'DISPATCHED');
    assert.ok(sos.patient && sos.location);

    const tracked = emergencyService.trackEmergency(sos.emergencyId);
    assert.equal(tracked.emergencyId, sos.emergencyId);

    const cancelled = emergencyService.cancelEmergency(sos.emergencyId, { reason: 'Resolved' });
    assert.equal(cancelled.status, 'CANCELLED');
    assert.ok(emergencyService.getHelplines().length > 0);
  });
});

describe('FhirBuilder, ConsentService, NhmReporter, ReminderService & AbdmGateway', () => {
  it('builds NRCES-compliant FHIR R4 bundles without MMC- prefixes', () => {
    const docTypes = [
      'OPConsultation',
      'DischargeSummary',
      'DiagnosticReport',
      'Prescription',
      'ImmunizationRecord',
      'WellnessRecord'
    ];

    for (const docType of docTypes) {
      const bundle = FhirBuilder.buildDocumentBundle(docType, {
        bundleId: `HW-TEST-${docType}`
      });
      assert.equal(bundle.resourceType, 'Bundle');
      assert.equal(bundle.id, `HW-TEST-${docType}`);
      assert.ok(!JSON.stringify(bundle).includes('MMC-'));
    }
  });

  it('enforces NotFoundError on missing consentId and runs full consent lifecycle', () => {
    const created = consentService.createConsentRequest({
      patientAbhaId: 'HW-24-99998888',
      purposeCode: 'CARE_MANAGEMENT',
      dataTypes: ['OPConsultation', 'Prescription']
    });
    assert.equal(created.status, 'REQUESTED');

    const granted = consentService.grantConsent(created.consentId);
    assert.equal(granted.status, 'GRANTED');
    assert.equal(consentService.isAuthorized(created.consentId, 'OPConsultation'), true);

    const revoked = consentService.revokeConsent(created.consentId);
    assert.equal(revoked.status, 'REVOKED');
    assert.equal(consentService.isAuthorized(created.consentId, 'OPConsultation'), false);

    assert.throws(() => consentService.grantConsent('NONEXISTENT-ID'), NotFoundError);
    assert.throws(() => consentService.revokeConsent('NONEXISTENT-ID'), NotFoundError);
  });

  it('generates NHM reports, evaluates referral SLA, and executes ABDM gateway flows', async () => {
    assert.ok(nhmReporter.getHmisMonthlyReport('December 2026').length >= 8);
    assert.ok(nhmReporter.getMctsReport('December 2026').totalMothersTracked > 0);
    assert.ok(nhmReporter.getNikshayReport('December 2026').dotsAdherenceRate > 0);
    assert.ok(nhmReporter.getNcdReport('December 2026').screenedCount > 0);

    const overdueEmergency = reminderService.evaluateReferralSla({
      id: 'REF-SLA-TEST',
      stage: 'IN_TRANSIT',
      urgency: 'EMERGENCY',
      createdAt: new Date(Date.now() - 5 * 3600 * 1000).toISOString()
    });
    assert.equal(overdueEmergency.isOverdue, true);
    assert.equal(overdueEmergency.recommendedAction, 'ALERT_DHO_AND_108');

    const smsRes = await smsService.sendReferralSms(
      '9800000001',
      'Test Patient',
      'REF-123',
      'Central District Hospital',
      '108'
    );
    assert.equal(smsRes.success, true);

    const otpInit = await abdmGateway.generateAbhaOtp('MOBILE', '9823012345');
    assert.equal(otpInit.success, true);
    const badOtp = await abdmGateway.verifyAbhaOtp(otpInit.txnId, '000000');
    assert.equal(badOtp.success, false);
    const okOtp = await abdmGateway.verifyAbhaOtp(otpInit.txnId, '789123');
    assert.equal(okOtp.success, true);
  });
});
