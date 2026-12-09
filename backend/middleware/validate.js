/**
 * Reusable Input Validation & Formatting Helpers
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const { ValidationError } = require('../errors/AppError');

/**
 * Checks whether a value is a non-null plain object (not an array).
 * @param {unknown} value
 * @returns {boolean}
 */
function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

/**
 * Checks whether a value is a non-empty trimmed string.
 * @param {unknown} value
 * @returns {boolean}
 */
function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

/**
 * Ensures `req.body` is a plain object (or defaults empty/undefined body to `{}` when allowed).
 * Throws `ValidationError` if a non-object value such as an array or primitive was sent.
 * @param {unknown} body
 * @param {boolean} [allowEmpty=true]
 * @returns {Record<string, unknown>}
 */
function ensurePlainBody(body, allowEmpty = true) {
  if (body === undefined || body === null) {
    if (allowEmpty) return {};
    throw new ValidationError('Request body must be a JSON object.');
  }
  if (!isPlainObject(body)) {
    throw new ValidationError('Request body must be a JSON object.');
  }
  return body;
}

/**
 * Validates optional string fields when present in an object.
 * @param {Record<string, unknown>} obj
 * @param {string[]} fields
 * @param {boolean} [allowEmpty=true]
 */
function assertOptionalStrings(obj, fields, allowEmpty = true) {
  const details = [];
  for (const field of fields) {
    if (obj[field] !== undefined && obj[field] !== null) {
      if (typeof obj[field] !== 'string' || (!allowEmpty && !obj[field].trim())) {
        details.push({
          field,
          message: allowEmpty
            ? `${field} must be a string when provided.`
            : `${field} must be a non-empty string when provided.`
        });
      }
    }
  }
  if (details.length > 0) {
    throw new ValidationError(details[0].message, details);
  }
}

/**
 * Parses and validates optional `page` and `limit` pagination query parameters.
 * When both are omitted, returns `{ hasPagination: false, page: null, limit: null }`.
 * @param {Record<string, unknown>} query
 * @returns {{ hasPagination: boolean, page: number | null, limit: number | null }}
 */
function parsePaginationParams(query = {}) {
  const rawPage = query.page;
  const rawLimit = query.limit;

  if (rawPage === undefined && rawLimit === undefined) {
    return { hasPagination: false, page: null, limit: null };
  }

  const page = rawPage === undefined ? 1 : Number(rawPage);
  const limit = rawLimit === undefined ? 20 : Number(rawLimit);

  if (
    !Number.isInteger(page) ||
    page < 1 ||
    !Number.isInteger(limit) ||
    limit < 1 ||
    limit > 100
  ) {
    throw new ValidationError(
      'Invalid pagination parameters: page must be an integer >= 1 and limit must be an integer between 1 and 100.',
      [
        { field: 'page', value: rawPage },
        { field: 'limit', value: rawLimit }
      ]
    );
  }

  return { hasPagination: true, page, limit };
}

/**
 * Validates export format query/route parameter (`csv` or `json`, case-insensitive).
 * @param {unknown} rawFormat
 * @param {string} [defaultFormat='csv']
 * @returns {'csv' | 'json'}
 */
function validateExportFormat(rawFormat, defaultFormat = 'csv') {
  if (rawFormat === undefined || rawFormat === null || rawFormat === '') {
    return defaultFormat;
  }
  if (typeof rawFormat !== 'string') {
    throw new ValidationError('Invalid export format. Allowed formats: csv, json.');
  }
  const normalized = rawFormat.trim().toLowerCase();
  if (normalized !== 'csv' && normalized !== 'json') {
    throw new ValidationError(
      `Unsupported export format "${rawFormat}". Allowed formats: csv, json.`,
      [{ field: 'format', allowed: ['csv', 'json'] }]
    );
  }
  return normalized;
}

/**
 * Escapes a single CSV field according to RFC 4180.
 * @param {unknown} value
 * @returns {string}
 */
function escapeCsvField(value) {
  if (value === null || value === undefined) return '';
  const str = String(value);
  if (str.includes('"') || str.includes(',') || str.includes('\n') || str.includes('\r')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Serializes headers and row arrays into a compliant CSV string.
 * @param {string[]} headers
 * @param {Array<Array<unknown>>} rows
 * @returns {string}
 */
function toCsv(headers, rows) {
  const headerLine = headers.map(escapeCsvField).join(',');
  const dataLines = rows.map((row) => row.map(escapeCsvField).join(','));
  return [headerLine, ...dataLines].join('\n');
}

/**
 * Creates Express middleware executing a synchronous validator function on `req`.
 * @param {(req: import('express').Request) => void} validatorFn
 * @returns {import('express').RequestHandler}
 */
function validateRequest(validatorFn) {
  return (req, res, next) => {
    try {
      validatorFn(req);
      next();
    } catch (err) {
      next(err);
    }
  };
}

module.exports = {
  isPlainObject,
  isNonEmptyString,
  ensurePlainBody,
  assertOptionalStrings,
  parsePaginationParams,
  validateExportFormat,
  escapeCsvField,
  toCsv,
  validateRequest
};
