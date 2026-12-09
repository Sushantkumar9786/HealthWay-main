/**
 * Authentication & Authorization HTTP Controller
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const authService = require('../services/authService');

/**
 * Handles `POST /api/auth/login`.
 */
function login(req, res) {
  const result = authService.login(req.body);
  return res.json({
    success: true,
    message: 'Login successful',
    ...result
  });
}

/**
 * Handles `POST /api/auth/signup`.
 */
function signup(req, res) {
  const result = authService.signup(req.body);
  return res.status(201).json({
    success: true,
    message: 'Account registered successfully',
    ...result
  });
}

/**
 * Handles `GET /api/auth/me`.
 */
function getMe(req, res) {
  const authHeader = req.headers['authorization'];
  const token =
    typeof authHeader === 'string' && authHeader.startsWith('Bearer ')
      ? authHeader.split(' ')[1]
      : null;

  const profile = authService.getProfileFromToken(token);
  return res.json({
    success: true,
    ...profile
  });
}

/**
 * Handles `GET /api/auth/users`.
 */
function listUsers(req, res) {
  const users = authService.listUsers();
  return res.json({
    success: true,
    count: users.length,
    users
  });
}

/**
 * Handles `POST /api/auth/verify-permission`.
 */
function verifyPermission(req, res) {
  const result = authService.verifyPermission(req.body);
  return res.json({
    success: true,
    ...result
  });
}

module.exports = {
  login,
  signup,
  getMe,
  listUsers,
  verifyPermission
};
