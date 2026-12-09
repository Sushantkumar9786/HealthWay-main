/**
 * Authentication & Authorization Domain Service
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const jwt = require('jsonwebtoken');
const config = require('../config/env');
const userRepository = require('../repositories/userRepository');
const {
  ValidationError,
  UnauthorizedError,
  NotFoundError,
  ConflictError
} = require('../errors/AppError');

/**
 * Generates a signed JWT access token for a user record.
 * @param {object} user
 * @returns {string}
 */
function generateToken(user) {
  return jwt.sign(
    {
      id: user.id,
      username: user.username,
      role: user.role,
      name: user.name,
      facility: user.facility,
      subCentre: user.subCentre,
      village: user.village,
      permissions: user.permissions || userRepository.RolePermissions[user.role] || []
    },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn }
  );
}

/**
 * Strips sensitive credential fields from a user object.
 * @param {object | null} user
 * @returns {object | null}
 */
function sanitizeUser(user) {
  if (!user) return null;
  const { password, passwordHash, ...safe } = user;
  return safe;
}

/**
 * Builds a session descriptor compatible with the frontend SessionRecord contract.
 * @param {object} user
 * @param {string} token
 * @returns {object}
 */
function buildSession(user, token) {
  return {
    id: 'ACTIVE_SESSION',
    userId: user.id,
    username: user.username,
    name: user.name,
    role: user.role,
    token: token || `hw_tk_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
    loginTime: new Date().toISOString(),
    village: user.village,
    subCentre: user.subCentre,
    facility: user.facility,
    designation: user.designation,
    abhaId: user.abhaId
  };
}

/**
 * Authenticates a user by username and password and issues a JWT session.
 * @param {{ username: string, password: string }} credentials
 * @returns {{ token: string, user: object, session: object, permissions: string[] }}
 */
function login({ username, password }) {
  const cleanUsername = username.trim().toLowerCase();
  const cleanPassword = password.trim();

  const user = userRepository.findByUsername(cleanUsername);
  if (!user) {
    throw new UnauthorizedError('User not found. Please verify your username or sign up.');
  }

  const isValid = userRepository.verifyCredentials(cleanPassword, user);
  if (!isValid) {
    throw new UnauthorizedError('Invalid password. Please check your credentials.');
  }

  const token = generateToken(user);
  const session = buildSession(user, token);
  const safeUser = sanitizeUser(user);

  return {
    token,
    user: safeUser,
    session,
    permissions: user.permissions || userRepository.RolePermissions[user.role] || []
  };
}

/**
 * Registers a new staff or citizen account and returns an active JWT session.
 * @param {object} payload
 * @returns {{ token: string, user: object, session: object, permissions: string[] }}
 */
function signup(payload) {
  const cleanUsername = payload.username.trim().toLowerCase();
  const existing = userRepository.findByUsername(cleanUsername);
  if (existing) {
    throw new ConflictError('This username is already taken. Please select a different username.');
  }

  const newUser = userRepository.create({
    username: payload.username,
    password: payload.password,
    role: payload.role,
    name: payload.name,
    phone: typeof payload.phone === 'string' ? payload.phone : '',
    email: typeof payload.email === 'string' ? payload.email : '',
    village: typeof payload.village === 'string' ? payload.village : '',
    subCentre: typeof payload.subCentre === 'string' ? payload.subCentre : '',
    facility: typeof payload.facility === 'string' ? payload.facility : '',
    designation: typeof payload.designation === 'string' ? payload.designation : '',
    abhaId: typeof payload.abhaId === 'string' ? payload.abhaId : '',
    registrationNo: typeof payload.registrationNo === 'string' ? payload.registrationNo : ''
  });

  const token = generateToken(newUser);
  const session = buildSession(newUser, token);
  const safeUser = sanitizeUser(newUser);

  return {
    token,
    user: safeUser,
    session,
    permissions: newUser.permissions
  };
}

/**
 * Verifies a raw Bearer JWT and fetches the associated user profile.
 * @param {string} token
 * @returns {{ user: object, permissions: string[], allowedPortals: string[] }}
 */
function getProfileFromToken(token) {
  if (!token) {
    throw new UnauthorizedError('Not authenticated. Session token missing.');
  }

  let decoded;
  try {
    decoded = jwt.verify(token, config.jwtSecret);
  } catch {
    throw new UnauthorizedError('Invalid or expired token.');
  }

  const user = userRepository.findById(decoded.id) || userRepository.findByUsername(decoded.username);
  if (!user) {
    throw new NotFoundError('User profile no longer exists.');
  }

  return {
    user: sanitizeUser(user),
    permissions: user.permissions || userRepository.RolePermissions[user.role] || [],
    allowedPortals: userRepository.RolePortals[user.role] || []
  };
}

/**
 * Lists all sanitized registered users.
 * @returns {Array<object>}
 */
function listUsers() {
  return userRepository.findAll(true);
}

/**
 * Evaluates whether a role can access a portal path and optional granular permission.
 * @param {{ role: string, portalPath: string, permission?: string | null }} input
 * @returns {object}
 */
function verifyPermission({ role, portalPath, permission }) {
  const cleanRole = role.trim();
  const cleanPortalPath = portalPath.trim();
  if (!userRepository.UserRoleEnum.includes(cleanRole)) {
    throw new ValidationError(`Valid role is required: [${userRepository.UserRoleEnum.join(', ')}]`);
  }

  const permissions = userRepository.RolePermissions[cleanRole] || [];
  const allowedPortals = userRepository.RolePortals[cleanRole] || [];
  const portalAllowed = userRepository.canAccessPortal(cleanRole, cleanPortalPath);

  let permissionAllowed = true;
  if (permission) {
    permissionAllowed = cleanRole === 'admin' || permissions.includes(permission.trim());
  }

  return {
    allowed: portalAllowed && permissionAllowed,
    role: cleanRole,
    portalPath: cleanPortalPath,
    permission: permission ? permission.trim() : null,
    permissions,
    allowedPortals
  };
}

module.exports = {
  generateToken,
  sanitizeUser,
  buildSession,
  login,
  signup,
  getProfileFromToken,
  listUsers,
  verifyPermission
};
