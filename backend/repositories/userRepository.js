/**
 * User Repository - Pure Data Access Layer
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const {
  UserRoleEnum,
  RolePermissions,
  RolePortals,
  findUserByUsername,
  findUserById,
  getAllUsers,
  verifyPassword,
  createUser,
  canAccessPortal
} = require('../models/User');

/**
 * Repository encapsulating user persistence and credential checks.
 */
const userRepository = {
  UserRoleEnum,
  RolePermissions,
  RolePortals,

  /**
   * Finds a user record by normalized username.
   * @param {string} username
   * @returns {object | null}
   */
  findByUsername(username) {
    return findUserByUsername(username);
  },

  /**
   * Finds a user record by user ID.
   * @param {string} id
   * @returns {object | null}
   */
  findById(id) {
    return findUserById(id);
  },

  /**
   * Returns all registered users.
   * @param {boolean} [sanitize=true]
   * @returns {Array<object>}
   */
  findAll(sanitize = true) {
    return getAllUsers(sanitize);
  },

  /**
   * Verifies a plaintext password against a user's stored bcrypt hash.
   * @param {string} password
   * @param {object} user
   * @returns {boolean}
   */
  verifyCredentials(password, user) {
    return verifyPassword(password, user);
  },

  /**
   * Persists a new user record with a bcrypt-hashed password.
   * @param {object} userData
   * @returns {object}
   */
  create(userData) {
    return createUser(userData);
  },

  /**
   * Checks whether a role has access to a given portal path.
   * @param {string} role
   * @param {string} portalPath
   * @returns {boolean}
   */
  canAccessPortal(role, portalPath) {
    return canAccessPortal(role, portalPath);
  }
};

module.exports = userRepository;
