/**
 * Comprehensive Backend Route & Authentication Verification Test Suite
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

process.env.NODE_ENV = 'test';
process.env.PORT = '5099';

const http = require('http');
const app = require('../server');

const TEST_PORT = 5099;
let server;

function request(method, path, body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : null;
    const reqHeaders = {
      'Content-Type': 'application/json',
      ...headers
    };
    if (payload) {
      reqHeaders['Content-Length'] = Buffer.byteLength(payload);
    }

    const req = http.request(
      {
        hostname: '127.0.0.1',
        port: TEST_PORT,
        path,
        method,
        headers: reqHeaders
      },
      (res) => {
        let rawData = '';
        res.on('data', (chunk) => {
          rawData += chunk;
        });
        res.on('end', () => {
          try {
            const parsed = JSON.parse(rawData);
            resolve({ statusCode: res.statusCode, headers: res.headers, data: parsed });
          } catch (e) {
            resolve({ statusCode: res.statusCode, headers: res.headers, data: rawData });
          }
        });
      }
    );

    req.on('error', (err) => reject(err));
    if (payload) {
      req.write(payload);
    }
    req.end();
  });
}

let passedTests = 0;
let failedTests = 0;

function assert(condition, testName) {
  if (condition) {
    passedTests++;
    console.log(`[PASS] ${testName}`);
  } else {
    failedTests++;
    console.error(`[FAIL] ${testName}`);
  }
}

async function runTests() {
  console.log('[START] Running HealthWay Backend Test Suite...\n');

  server = app.listen(TEST_PORT, async () => {
    try {
      // 1. Health check test
      const healthRes = await request('GET', '/api/health');
      assert(healthRes.statusCode === 200 && healthRes.data.status === 'OK', 'GET /api/health returns 200 OK');

      // 2. Ping test
      const pingRes = await request('GET', '/api/ping');
      assert(pingRes.statusCode === 200 && pingRes.data.status === 'pong', 'GET /api/ping returns 200 pong');

      // 3. Authenticate 4 ASHA workers
      const ashaAccounts = [
        { u: 'prachi-ashaworker', p: 'Asha@Prachi2026', name: 'Prachi Patil', village: 'Wagholi' },
        { u: 'rohit-ashaworker', p: 'Asha@Rohit2026', name: 'Rohit Kamble', village: 'Kharadi' },
        { u: 'anjali-ashaworker', p: 'Asha@Anjali2026', name: 'Anjali Shinde', village: 'Lohegaon' },
        { u: 'jaya-ashaworker', p: 'Asha@Jaya2026', name: 'Jaya Deshmukh', village: 'Vadgaon' }
      ];

      let prachiToken = null;
      for (const asha of ashaAccounts) {
        const loginRes = await request('POST', '/api/auth/login', { username: asha.u, password: asha.p });
        assert(
          loginRes.statusCode === 200 && loginRes.data.success && loginRes.data.user.role === 'asha',
          `POST /api/auth/login - ASHA Worker (${asha.u}) login verified`
        );
        if (asha.u === 'prachi-ashaworker') {
          prachiToken = loginRes.data.token;
        }
      }

      // 4. Authenticate Doctor, Patient, Admin
      const otherAccounts = [
        { u: 'dr.shinde', p: 'Doctor@123', role: 'doctor' },
        { u: 'sunita.patil', p: 'Patient@123', role: 'patient' },
        { u: 'dho.pune', p: 'Admin@123', role: 'admin' }
      ];

      for (const acc of otherAccounts) {
        const loginRes = await request('POST', '/api/auth/login', { username: acc.u, password: acc.p });
        assert(
          loginRes.statusCode === 200 && loginRes.data.success && loginRes.data.user.role === acc.role,
          `POST /api/auth/login - ${acc.role.toUpperCase()} (${acc.u}) login verified`
        );
      }

      // 5. Invalid credentials rejection (401)
      const badLogin = await request('POST', '/api/auth/login', { username: 'prachi-ashaworker', password: 'WrongPassword!' });
      assert(badLogin.statusCode === 401 && badLogin.data.success === false, 'POST /api/auth/login - Reject invalid password (401)');

      // 6. Non-string inputs edge case on login (must return 400, NOT crash with 500)
      const nonStringLogin = await request('POST', '/api/auth/login', { username: 12345, password: { nested: true } });
      assert(nonStringLogin.statusCode === 400 && nonStringLogin.data.success === false, 'POST /api/auth/login - Reject non-string input safely (400 Bad Request)');

      // 7. Non-string inputs edge case on signup (must return 400, NOT crash with 500)
      const nonStringSignup = await request('POST', '/api/auth/signup', { username: 123, password: null, role: 'asha', name: [] });
      assert(nonStringSignup.statusCode === 400 && nonStringSignup.data.success === false, 'POST /api/auth/signup - Reject non-string input safely (400 Bad Request)');

      // 8. Test GET /api/auth/me with JWT Token
      const meRes = await request('GET', '/api/auth/me', null, { Authorization: `Bearer ${prachiToken}` });
      assert(
        meRes.statusCode === 200 && meRes.data.success && meRes.data.user.username === 'prachi-ashaworker',
        'GET /api/auth/me - Authenticated profile retrieval verified'
      );

      // 9. Test GET /api/auth/users
      const usersRes = await request('GET', '/api/auth/users');
      assert(usersRes.statusCode === 200 && usersRes.data.count >= 7, 'GET /api/auth/users - Returns 7+ registered users');

      // 10. Test POST /api/auth/signup
      const testSignupUsername = `test-worker-${Date.now()}`;
      const signupRes = await request('POST', '/api/auth/signup', {
        username: testSignupUsername,
        password: 'Password@123',
        role: 'asha',
        name: 'Savita Pawar',
        phone: '9822998877',
        village: 'Koregaon Bhima',
        subCentre: 'Koregaon SC',
        facility: 'PHC Wagholi'
      });
      assert(signupRes.statusCode === 201 && signupRes.data.success, 'POST /api/auth/signup - New registration created');

      // 11. Role Permission checks for ASHA
      const ashaPatientRes = await request('POST', '/api/auth/verify-permission', { role: 'asha', portalPath: '/asha/patients' });
      assert(ashaPatientRes.statusCode === 200 && ashaPatientRes.data.allowed === true, 'POST /api/auth/verify-permission - ASHA allowed on /asha/patients');

      const ashaModeRes = await request('POST', '/api/auth/verify-permission', { role: 'asha', portalPath: '/asha-mode' });
      assert(ashaModeRes.statusCode === 200 && ashaModeRes.data.allowed === true, 'POST /api/auth/verify-permission - ASHA allowed on /asha-mode');

      const ashaIntakeRes = await request('POST', '/api/auth/verify-permission', { role: 'asha', portalPath: '/patient/intake' });
      assert(ashaIntakeRes.statusCode === 200 && ashaIntakeRes.data.allowed === true, 'POST /api/auth/verify-permission - ASHA allowed on /patient/intake');

      const ashaRegisterRes = await request('POST', '/api/auth/verify-permission', { role: 'asha', portalPath: '/patient/register' });
      assert(ashaRegisterRes.statusCode === 200 && ashaRegisterRes.data.allowed === true, 'POST /api/auth/verify-permission - ASHA allowed on /patient/register');

      const ashaVoiceRes = await request('POST', '/api/auth/verify-permission', { role: 'asha', portalPath: '/voice' });
      assert(ashaVoiceRes.statusCode === 200 && ashaVoiceRes.data.allowed === true, 'POST /api/auth/verify-permission - ASHA allowed on /voice');

      const permDenyRes = await request('POST', '/api/auth/verify-permission', { role: 'asha', portalPath: '/admin/finances' });
      assert(permDenyRes.statusCode === 200 && permDenyRes.data.allowed === false, 'POST /api/auth/verify-permission - ASHA denied on /admin/finances');

      // 12. Role Permission checks for Doctor
      const docRefRes = await request('POST', '/api/auth/verify-permission', { role: 'doctor', portalPath: '/referral' });
      assert(docRefRes.statusCode === 200 && docRefRes.data.allowed === true, 'POST /api/auth/verify-permission - Doctor allowed on /referral');

      const docDiagRes = await request('POST', '/api/auth/verify-permission', { role: 'doctor', portalPath: '/diagnostic' });
      assert(docDiagRes.statusCode === 200 && docDiagRes.data.allowed === true, 'POST /api/auth/verify-permission - Doctor allowed on /diagnostic');

      const docDenyRes = await request('POST', '/api/auth/verify-permission', { role: 'doctor', portalPath: '/asha/mode' });
      assert(docDenyRes.statusCode === 200 && docDenyRes.data.allowed === false, 'POST /api/auth/verify-permission - Doctor denied on /asha/mode');

      // 13. Referrals route check
      const refRes = await request('GET', '/api/referrals');
      assert(
        refRes.statusCode === 200 && refRes.data.success && refRes.data.count >= 5 && Array.isArray(refRes.data.data),
        'GET /api/referrals - Active with 5+ referral records'
      );

      // 14. Diagnostics route check
      const diagRes = await request('GET', '/api/diagnostics/orders');
      assert(
        diagRes.statusCode === 200 && diagRes.data.success && diagRes.data.count >= 4 && Array.isArray(diagRes.data.orders),
        'GET /api/diagnostics/orders - Active with 4+ diagnostic test orders'
      );

      const diagLabsRes = await request('GET', '/api/diagnostics/labs');
      assert(diagLabsRes.statusCode === 200 && diagLabsRes.data.count >= 6, 'GET /api/diagnostics/labs - Returns 6 empanelled labs');

      const diagTestsRes = await request('GET', '/api/diagnostics/tests');
      assert(diagTestsRes.statusCode === 200 && diagTestsRes.data.totalTests >= 18, 'GET /api/diagnostics/tests - Returns tests directory');

      // 15. Medicines route check
      const medRes = await request('GET', '/api/medicines');
      assert(
        medRes.statusCode === 200 && medRes.data.success && medRes.data.count >= 18 && Array.isArray(medRes.data.medicines),
        'GET /api/medicines - Active with 18 Essential EDL Medicines'
      );

      const medSearchRes = await request('GET', '/api/medicines?search=paracetamol');
      assert(
        medSearchRes.statusCode === 200 && medSearchRes.data.count >= 1,
        'GET /api/medicines?search=paracetamol - Search filtering active'
      );

      const medStockRes = await request('GET', '/api/medicines/stock?facilityId=FAC001');
      assert(
        medStockRes.statusCode === 200 && medStockRes.data.count >= 1,
        'GET /api/medicines/stock - Facility inventory ledger query verified'
      );

      // 16. High-Risk route check
      const hrRes = await request('GET', '/api/highrisk/patients');
      assert(
        hrRes.statusCode === 200 && hrRes.data.success && hrRes.data.count >= 8 && Array.isArray(hrRes.data.patients),
        'GET /api/highrisk/patients - Active with 8+ registered high-risk cohort'
      );

      const hrAnalyticsRes = await request('GET', '/api/highrisk/analytics');
      assert(
        hrAnalyticsRes.statusCode === 200 && hrAnalyticsRes.data.analytics.totalCohort >= 8,
        'GET /api/highrisk/analytics - Live analytics computed successfully'
      );

      // 17. Dashboard route check
      const dashRes = await request('GET', '/api/dashboard/facilities');
      assert(dashRes.statusCode === 200 && Array.isArray(dashRes.data), 'GET /api/dashboard/facilities - Active');

      // 18. Sync route check
      const syncRes = await request('GET', '/api/sync/status');
      assert(syncRes.statusCode === 200 && syncRes.data.success, 'GET /api/sync/status - Active');

      // 19. Emergency route check
      const emgRes = await request('POST', '/api/emergency/dispatch', {
        type: 'CRITICAL_TRAUMA',
        location: { lat: 18.5614, lng: 73.9838 }
      });
      assert(
        (emgRes.statusCode === 200 || emgRes.statusCode === 201) && emgRes.data.success,
        'POST /api/emergency/dispatch - Active'
      );

      // 20. ABDM route check
      const abdmRes = await request('GET', '/api/abdm/status');
      assert(abdmRes.statusCode === 200 && abdmRes.data.success, 'GET /api/abdm/status - Active');

      // 21. FHIR route check
      const fhirRes = await request('GET', '/api/fhir/metadata');
      assert(fhirRes.statusCode === 200 && fhirRes.data.resourceType === 'CapabilityStatement', 'GET /api/fhir/metadata - Conforms to FHIR R4');

      // 22. Interop route check
      const interopRes = await request('GET', '/api/interop/systems');
      assert(
        interopRes.statusCode === 200 && (Array.isArray(interopRes.data) || Array.isArray(interopRes.data.systems)),
        'GET /api/interop/systems - Active'
      );

      // 23. Regression tests for Gate 2 non-string / malformed 400 guards & FHIR/MMC fixes
      const nonStringPermRes = await request('POST', '/api/auth/verify-permission', {
        role: 'asha',
        portalPath: 12345
      });
      assert(
        nonStringPermRes.statusCode === 400 && nonStringPermRes.data.success === false,
        'POST /api/auth/verify-permission - Reject non-string portalPath (400 Bad Request)'
      );

      const blankPermRes = await request('POST', '/api/auth/verify-permission', {
        role: 'asha',
        portalPath: '   '
      });
      assert(
        blankPermRes.statusCode === 400 && blankPermRes.data.success === false,
        'POST /api/auth/verify-permission - Reject blank portalPath (400 Bad Request)'
      );

      const nonStringStockRes = await request('POST', '/api/medicines/stock/update', {
        facilityId: 123,
        medicineId: 456,
        quantity: 'abc'
      });
      assert(
        nonStringStockRes.statusCode === 400 && nonStringStockRes.data.success === false,
        'POST /api/medicines/stock/update - Reject non-string IDs & non-numeric quantity (400 Bad Request)'
      );

      const badQtyStockRes = await request('POST', '/api/medicines/stock/update', {
        facilityId: 'FAC001',
        medicineId: 'MED-001',
        quantity: -5
      });
      assert(
        badQtyStockRes.statusCode === 400 && badQtyStockRes.data.success === false,
        'POST /api/medicines/stock/update - Reject negative quantity (400 Bad Request)'
      );

      const nonStringAlertRes = await request('POST', '/api/medicines/subscribe-alert', {
        phone: 9800000001,
        medicineId: 'MED-001'
      });
      assert(
        nonStringAlertRes.statusCode === 400 && nonStringAlertRes.data.success === false,
        'POST /api/medicines/subscribe-alert - Reject non-string phone (400 Bad Request)'
      );

      const nonStringHrCreateRes = await request('POST', '/api/highrisk/patients', {
        nameEn: 123,
        category: 'NCD',
        assignedAsha: 456
      });
      assert(
        nonStringHrCreateRes.statusCode === 400 && nonStringHrCreateRes.data.success === false,
        'POST /api/highrisk/patients - Reject non-string patient fields (400 Bad Request)'
      );

      const nonStringHrVisitRes = await request('POST', '/api/highrisk/visit', {
        patientId: 101,
        nextScheduledDate: '2026-12-10'
      });
      assert(
        nonStringHrVisitRes.statusCode === 400 && nonStringHrVisitRes.data.success === false,
        'POST /api/highrisk/visit - Reject non-string patientId (400 Bad Request)'
      );

      const nonStringHrEscalateRes = await request('POST', '/api/highrisk/escalate', {
        patientId: 101,
        level: 'DHO'
      });
      assert(
        nonStringHrEscalateRes.statusCode === 400 && nonStringHrEscalateRes.data.success === false,
        'POST /api/highrisk/escalate - Reject non-string patientId (400 Bad Request)'
      );

      const nonStringAbdmInitRes = await request('POST', '/api/abdm/users/auth/init', {
        authMethod: 'MOBILE',
        identifier: 9823012345
      });
      assert(
        nonStringAbdmInitRes.statusCode === 400 && nonStringAbdmInitRes.data.success === false,
        'POST /api/abdm/users/auth/init - Reject non-string identifier (400 Bad Request)'
      );

      const emptyDashActionRes = await request('POST', '/api/dashboard/facility/FAC001/action', {});
      assert(
        emptyDashActionRes.statusCode === 400 && emptyDashActionRes.data.success === false,
        'POST /api/dashboard/facility/:id/action - Reject empty actionType (400 Bad Request)'
      );

      const customBundleRes = await request('GET', '/api/fhir/Bundle/MY-CUSTOM-ID');
      const customBundleJson = JSON.stringify(customBundleRes.data);
      assert(
        customBundleRes.statusCode === 200 && customBundleRes.data.id === 'MY-CUSTOM-ID',
        'GET /api/fhir/Bundle/MY-CUSTOM-ID - Returns requested bundle id'
      );
      assert(
        !customBundleJson.includes('MMC-'),
        'GET /api/fhir/Bundle/:id - Contains zero MMC- legacy registration strings'
      );

      const genBundleRes = await request('POST', '/api/fhir/generate/OPConsultation', {});
      assert(
        genBundleRes.statusCode === 200 && !JSON.stringify(genBundleRes.data).includes('MMC-'),
        'POST /api/fhir/generate/OPConsultation - Contains zero MMC- legacy registration strings'
      );

      // 24. M1 & R4 API Explorer, Health Diagnostics, Pagination, CSV Export, and Canonical Error Shape checks
      const docsHtmlRes = await request('GET', '/api/docs');
      assert(
        docsHtmlRes.statusCode === 200 &&
          typeof docsHtmlRes.data === 'string' &&
          docsHtmlRes.data.includes('HealthWay API Explorer'),
        'GET /api/docs - Serves self-contained HTML OpenAPI Explorer'
      );

      const docsSpecRes = await request('GET', '/api/docs/openapi.json');
      assert(
        docsSpecRes.statusCode === 200 &&
          docsSpecRes.data.openapi === '3.0.3' &&
          docsSpecRes.data.paths &&
          Object.keys(docsSpecRes.data.paths).length > 0,
        'GET /api/docs/openapi.json - Serves valid OpenAPI 3.0.3 specification'
      );

      assert(
        typeof healthRes.headers['x-request-id'] === 'string' &&
          healthRes.headers['x-request-id'].length > 0 &&
          typeof healthRes.data.environment === 'string' &&
          typeof healthRes.data.memoryUsageMb === 'number' &&
          healthRes.data.checks &&
          healthRes.data.checks.api === 'UP',
        'GET /api/health - Includes X-Request-Id header, environment, memoryUsageMb, and checks'
      );

      const pagedRefRes = await request('GET', '/api/referrals?page=1&limit=2');
      assert(
        pagedRefRes.statusCode === 200 &&
          pagedRefRes.data.pagination &&
          pagedRefRes.data.pagination.page === 1 &&
          pagedRefRes.data.pagination.limit === 2 &&
          pagedRefRes.data.data.length <= 2,
        'GET /api/referrals?page=1&limit=2 - Returns pagination metadata and bounded items'
      );

      const badRefPageRes = await request('GET', '/api/referrals?page=0&limit=999');
      assert(
        badRefPageRes.statusCode === 400 &&
          badRefPageRes.data.success === false &&
          badRefPageRes.data.code === 'VALIDATION_ERROR' &&
          badRefPageRes.data.stack === undefined,
        'GET /api/referrals?page=0&limit=999 - Rejects invalid pagination with 400 VALIDATION_ERROR'
      );

      const pagedMedRes = await request('GET', '/api/medicines?page=1&limit=3&search=tablet');
      assert(
        pagedMedRes.statusCode === 200 &&
          pagedMedRes.data.pagination &&
          pagedMedRes.data.pagination.page === 1 &&
          pagedMedRes.data.pagination.limit === 3 &&
          pagedMedRes.data.medicines.length <= 3,
        'GET /api/medicines?page=1&limit=3&search=tablet - Returns filtered paginated EDL items'
      );

      const badMedPageRes = await request('GET', '/api/medicines?page=-1&limit=101');
      assert(
        badMedPageRes.statusCode === 400 &&
          badMedPageRes.data.success === false &&
          badMedPageRes.data.code === 'VALIDATION_ERROR',
        'GET /api/medicines?page=-1&limit=101 - Rejects invalid pagination with 400 VALIDATION_ERROR'
      );

      const refExportCsv = await request('GET', '/api/referrals/export?format=csv');
      assert(
        refExportCsv.statusCode === 200 &&
          String(refExportCsv.headers['content-type'] || '').includes('text/csv') &&
          String(refExportCsv.headers['content-disposition'] || '').includes('attachment') &&
          typeof refExportCsv.data === 'string' &&
          refExportCsv.data.includes('Referral ID'),
        'GET /api/referrals/export?format=csv - Returns CSV attachment before /:id route'
      );

      const refExportBad = await request('GET', '/api/referrals/export?format=xml');
      assert(
        refExportBad.statusCode === 400 && refExportBad.data.code === 'VALIDATION_ERROR',
        'GET /api/referrals/export?format=xml - Rejects unsupported format (400 VALIDATION_ERROR)'
      );

      const medExportCsv = await request('GET', '/api/medicines/export?format=csv');
      assert(
        medExportCsv.statusCode === 200 &&
          String(medExportCsv.headers['content-type'] || '').includes('text/csv') &&
          typeof medExportCsv.data === 'string' &&
          medExportCsv.data.includes('Medicine ID'),
        'GET /api/medicines/export?format=csv - Returns CSV attachment before /:id route'
      );

      const medExportBad = await request('GET', '/api/medicines/export?format=xml');
      assert(
        medExportBad.statusCode === 400 && medExportBad.data.code === 'VALIDATION_ERROR',
        'GET /api/medicines/export?format=xml - Rejects unsupported format (400 VALIDATION_ERROR)'
      );

      const badRefStageRes = await request('PATCH', '/api/referrals/REF-DOES-NOT-EXIST/stage', {
        stage: 'BOGUS_STAGE'
      });
      assert(
        badRefStageRes.statusCode === 400 &&
          badRefStageRes.data.code === 'VALIDATION_ERROR' &&
          badRefStageRes.data.stack === undefined,
        'PATCH /api/referrals/:id/stage - Rejects invalid stage enum (400 VALIDATION_ERROR)'
      );

      const missingRefStageRes = await request('PATCH', '/api/referrals/REF-DOES-NOT-EXIST/stage', {
        stage: 'ACCEPTED'
      });
      assert(
        missingRefStageRes.statusCode === 404 &&
          missingRefStageRes.data.code === 'NOT_FOUND' &&
          missingRefStageRes.data.stack === undefined,
        'PATCH /api/referrals/:id/stage - Returns 404 NOT_FOUND for missing referral'
      );

      const missingOrderResultsRes = await request('POST', '/api/diagnostics/orders/ORD-MISSING/results', {
        results: { hemoglobin: '11.5 g/dL' }
      });
      assert(
        missingOrderResultsRes.statusCode === 404 &&
          missingOrderResultsRes.data.code === 'NOT_FOUND' &&
          missingOrderResultsRes.data.stack === undefined,
        'POST /api/diagnostics/orders/:id/results - Returns 404 NOT_FOUND for missing order'
      );

      const badOrderStatusRes = await request('PATCH', '/api/diagnostics/orders/ORD-001/status', {
        status: 'INVALID_STATUS'
      });
      assert(
        badOrderStatusRes.statusCode === 400 && badOrderStatusRes.data.code === 'VALIDATION_ERROR',
        'PATCH /api/diagnostics/orders/:id/status - Rejects invalid order status (400 VALIDATION_ERROR)'
      );

      const badIndentRes = await request('POST', '/api/medicines/indent', {
        facilityId: 'FAC001',
        urgency: 'SUPER_URGENT',
        items: []
      });
      assert(
        badIndentRes.statusCode === 400 && badIndentRes.data.code === 'VALIDATION_ERROR',
        'POST /api/medicines/indent - Rejects invalid urgency or empty items (400 VALIDATION_ERROR)'
      );

      const missingConsentGrantRes = await request('POST', '/api/abdm/consents/CONSENT-MISSING/grant', {});
      assert(
        missingConsentGrantRes.statusCode === 404 && missingConsentGrantRes.data.code === 'NOT_FOUND',
        'POST /api/abdm/consents/:id/grant - Returns 404 NOT_FOUND for missing consent'
      );

      const badSyncBatchRes = await request('POST', '/api/sync/batch', {});
      assert(
        badSyncBatchRes.statusCode === 400 && badSyncBatchRes.data.code === 'VALIDATION_ERROR',
        'POST /api/sync/batch - Rejects missing items array (400 VALIDATION_ERROR)'
      );

      const badInteropExportRes = await request('GET', '/api/interop/export/xml');
      assert(
        badInteropExportRes.statusCode === 400 && badInteropExportRes.data.code === 'VALIDATION_ERROR',
        'GET /api/interop/export/xml - Rejects unsupported format (400 VALIDATION_ERROR)'
      );

      const unknownRouteRes = await request('GET', '/api/route-that-does-not-exist');
      assert(
        unknownRouteRes.statusCode === 404 &&
          unknownRouteRes.data.success === false &&
          unknownRouteRes.data.code === 'NOT_FOUND' &&
          unknownRouteRes.data.stack === undefined,
        'GET /api/unknown - Returns 404 NOT_FOUND canonical JSON without stack trace'
      );

      const catalogMinStockRes = await request('POST', '/api/medicines/stock/update', {
        facilityId: 'FAC001',
        medicineId: 'MED-001',
        quantity: 250
      });
      assert(
        catalogMinStockRes.statusCode === 200 &&
          catalogMinStockRes.data.updatedStock &&
          catalogMinStockRes.data.updatedStock.minimumStock === 500,
        'POST /api/medicines/stock/update - Uses EDL catalog minimumStockDefault for MED-001'
      );

      const adhocMinStockRes = await request('POST', '/api/medicines/stock/update', {
        facilityId: 'FAC001',
        medicineId: 'MED-ADHOC-999',
        quantity: 120
      });
      assert(
        adhocMinStockRes.statusCode === 200 &&
          adhocMinStockRes.data.updatedStock &&
          adhocMinStockRes.data.updatedStock.minimumStock === 100,
        'POST /api/medicines/stock/update - Falls back to 100 for ad-hoc medicineId'
      );

      console.log(`\n========================================`);
      console.log(`TEST SUMMARY: ${passedTests} passed, ${failedTests} failed`);
      console.log(`========================================\n`);

      server.close(() => {
        process.exit(failedTests > 0 ? 1 : 0);
      });
    } catch (err) {
      console.error('[TEST ERROR]', err);
      if (server) server.close();
      process.exit(1);
    }
  });
}

runTests();
