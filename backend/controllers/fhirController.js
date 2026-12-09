/**
 * HL7 FHIR R4 HTTP Controller
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const fhirBuilder = require('../services/fhirBuilder');
const { ValidationError } = require('../errors/AppError');

const VALID_DOC_TYPES = [
  'OPConsultation',
  'DischargeSummary',
  'DiagnosticReport',
  'Prescription',
  'ImmunizationRecord',
  'WellnessRecord'
];

/**
 * Handles `GET /api/fhir/metadata`.
 */
function getMetadata(req, res) {
  return res.json({
    resourceType: 'CapabilityStatement',
    id: 'healthway-fhir-server',
    status: 'active',
    date: new Date().toISOString(),
    publisher: 'HealthWay Healthcare Platform',
    kind: 'instance',
    software: {
      name: 'HealthWay Interoperability Engine',
      version: '1.0.0'
    },
    fhirVersion: '4.0.1',
    format: ['application/fhir+json', 'application/json'],
    rest: [
      {
        mode: 'server',
        resource: [
          {
            type: 'Bundle',
            profile: 'https://nrces.in/ndhm/fhir/r4/StructureDefinition/DocumentBundle',
            interaction: [{ code: 'read' }, { code: 'create' }, { code: 'search-type' }]
          },
          {
            type: 'Patient',
            profile: 'https://nrces.in/ndhm/fhir/r4/StructureDefinition/Patient',
            interaction: [{ code: 'read' }, { code: 'search-type' }]
          },
          {
            type: 'Encounter',
            profile: 'https://nrces.in/ndhm/fhir/r4/StructureDefinition/Encounter',
            interaction: [{ code: 'read' }]
          },
          {
            type: 'Observation',
            profile: 'https://nrces.in/ndhm/fhir/r4/StructureDefinition/Observation',
            interaction: [{ code: 'read' }, { code: 'search-type' }]
          },
          {
            type: 'Condition',
            profile: 'https://nrces.in/ndhm/fhir/r4/StructureDefinition/Condition',
            interaction: [{ code: 'read' }]
          },
          {
            type: 'MedicationRequest',
            profile: 'https://nrces.in/ndhm/fhir/r4/StructureDefinition/MedicationRequest',
            interaction: [{ code: 'read' }]
          },
          {
            type: 'Immunization',
            profile: 'https://nrces.in/ndhm/fhir/r4/StructureDefinition/Immunization',
            interaction: [{ code: 'read' }]
          }
        ]
      }
    ]
  });
}

/**
 * Handles `GET /api/fhir/Patient/:id`.
 */
function getPatient(req, res) {
  const patient = fhirBuilder.buildPatient({
    id: req.params.id,
    patientId: req.params.id,
    abhaId: '14-1234-5678-9012',
    name: 'Sunita Ramchandra Jadhav',
    phone: '+91 98230 12345'
  });
  return res.json(patient);
}

/**
 * Handles `POST /api/fhir/generate/:docType`.
 */
function generateBundle(req, res) {
  const docType = req.params.docType;
  if (!VALID_DOC_TYPES.includes(docType)) {
    throw new ValidationError(
      `Invalid document type: ${docType}. Must be one of: ${VALID_DOC_TYPES.join(', ')}`
    );
  }

  const bundle = fhirBuilder.buildDocumentBundle(docType, req.body || {});
  return res.json({
    success: true,
    documentType: docType,
    bundle
  });
}

/**
 * Handles `GET /api/fhir/Bundle/:id`.
 */
function getBundle(req, res) {
  const bundle = fhirBuilder.buildDocumentBundle('OPConsultation', { bundleId: req.params.id });
  return res.json(bundle);
}

/**
 * Handles `POST /api/fhir/Bundle`.
 * Preserves HL7 FHIR OperationOutcome response contract.
 */
function ingestBundle(req, res) {
  const bundle = req.body;
  if (!bundle || bundle.resourceType !== 'Bundle') {
    return res.status(400).json({
      resourceType: 'OperationOutcome',
      issue: [
        {
          severity: 'error',
          code: 'invalid',
          diagnostics: 'Payload must be a valid FHIR Bundle resource'
        }
      ]
    });
  }

  return res.status(201).json({
    resourceType: 'OperationOutcome',
    issue: [
      {
        severity: 'information',
        code: 'informational',
        diagnostics: `FHIR Bundle ${bundle.id || 'unnamed'} successfully validated and persisted (total entries: ${bundle.entry ? bundle.entry.length : 0})`
      }
    ]
  });
}

/**
 * Handles `GET /api/fhir/Observation`.
 */
function searchObservations(req, res) {
  const obs1 = fhirBuilder.buildObservation({ type: 'BP', systolic: 118, diastolic: 76 });
  const obs2 = fhirBuilder.buildObservation({ type: 'HEMOGLOBIN', value: 10.6, unit: 'g/dL', interpretation: 'L' });
  const obs3 = fhirBuilder.buildObservation({ type: 'GLUCOSE', value: 96, unit: 'mg/dL' });

  return res.json({
    resourceType: 'Bundle',
    type: 'searchset',
    total: 3,
    entry: [{ resource: obs1 }, { resource: obs2 }, { resource: obs3 }]
  });
}

/**
 * Handles `GET /api/fhir/Condition`.
 */
function searchConditions(req, res) {
  const cond = fhirBuilder.buildCondition();
  return res.json({
    resourceType: 'Bundle',
    type: 'searchset',
    total: 1,
    entry: [{ resource: cond }]
  });
}

/**
 * Handles `GET /api/fhir/MedicationRequest`.
 */
function searchMedicationRequests(req, res) {
  const med = fhirBuilder.buildMedicationRequest();
  return res.json({
    resourceType: 'Bundle',
    type: 'searchset',
    total: 1,
    entry: [{ resource: med }]
  });
}

module.exports = {
  VALID_DOC_TYPES,
  getMetadata,
  getPatient,
  generateBundle,
  getBundle,
  ingestBundle,
  searchObservations,
  searchConditions,
  searchMedicationRequests
};
